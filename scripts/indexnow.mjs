// Tells Bing (and other IndexNow search engines: Yandex, Naver, Seznam…) that pages
// were added or changed, so they are crawled within hours instead of weeks.
//
// Only URLs that are NEW or whose <lastmod> CHANGED since the previous build are
// sent (sitemap.xml now vs. the same file at the base commit). The whole site is
// never submitted, and unchanged URLs are never resubmitted. They go out in small
// groups (10 per request) with a pause between requests, so Bing does not see a
// "batch mode" burst.
//
//   npm run indexnow                        diff against HEAD~1 (or $INDEXNOW_BASE)
//   npm run indexnow -- --base=<git-ref>    diff against another commit
//   npm run indexnow -- --dry-run           show what would be sent, send nothing
//   npm run indexnow -- --no-wait           skip the "is the key file live yet?" check
//   npm run indexnow -- --file=urls.txt     submit only the URLs listed in a file (manual override)
//
// The key is the name of the 32-character file in public/ (e.g. public/<key>.txt,
// whose content is the same key). Search engines fetch that file from your site
// to prove you own it, so it must be live before submitting.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ROOT, SITE_URL } from "./seo-lib.mjs";

const GROUP_SIZE = 10; // max URLs per request
const PAUSE_MS = 3_000; // pause between requests
const MAX_PER_RUN = 100; // safety cap for one run; the rest is reported, not sent

const HOST = new URL(SITE_URL).host; // www.replylingo.com
const ENDPOINT = "https://api.indexnow.org/indexnow";
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");

const keyFile = fs.readdirSync(path.join(ROOT, "public")).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file found in public/ (expected <32 hex chars>.txt)");
const key = keyFile.replace(".txt", "");
if (fs.readFileSync(path.join(ROOT, "public", keyFile), "utf8").trim() !== key) {
  throw new Error(`${keyFile} must contain exactly its own name (the key).`);
}
const keyLocation = `${SITE_URL}/${keyFile}`;

const argv = process.argv.slice(2);
const argVal = (name) => argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const lastmods = (xml) =>
  new Map([...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>\s*<lastmod>\s*([^<\s]+)\s*<\/lastmod>/g)].map((m) => [m[1], m[2]]));

let urls;
const fileArg = argVal("file");
if (fileArg) {
  urls = [...new Set(fs.readFileSync(path.resolve(ROOT, fileArg), "utf8").split(/\r?\n/).map((l) => l.trim()).filter(Boolean))];
} else {
  // Previous build's sitemap = sitemap.xml at the base commit.
  const base = argVal("base") || process.env.INDEXNOW_BASE || "HEAD~1";
  let prevXml = null;
  if (!/^0+$/.test(base)) {
    try {
      prevXml = execFileSync("git", ["show", `${base}:public/sitemap.xml`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    } catch {}
  }
  if (prevXml === null) {
    console.log(`IndexNow: no previous sitemap at "${base}" to compare with. Nothing submitted (never sends the whole site).`);
    process.exit(0);
  }
  const before = lastmods(prevXml);
  const after = lastmods(fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8"));
  urls = [...after].filter(([u, d]) => before.get(u) !== d).map(([u]) => u); // new, or lastmod changed
  console.log(`IndexNow: ${urls.length} added/changed of ${after.size} sitemap URLs (compared with ${base}).`);
}
const bad = urls.filter((u) => new URL(u).host !== HOST);
if (bad.length) throw new Error(`Sitemap has URLs outside ${HOST}: ${bad.slice(0, 3).join(", ")}`);
if (!urls.length) {
  console.log("IndexNow: nothing added or changed. Nothing submitted.");
  process.exit(0);
}
if (urls.length > MAX_PER_RUN) {
  console.log(`IndexNow: capping this run at ${MAX_PER_RUN} URLs; ${urls.length - MAX_PER_RUN} skipped (run again with --file= for those).`);
  urls = urls.slice(0, MAX_PER_RUN);
}

console.log(`IndexNow: ${urls.length} URLs for ${HOST}`);
console.log(`Key file: ${keyLocation}`);
if (dryRun) {
  urls.forEach((u) => console.log("  " + u));
  console.log("Dry run — nothing sent.");
  process.exit(0);
}

// Wait until the key file is actually served by the live site (a deploy can
// take a few minutes). Without it IndexNow answers 403.
async function keyIsLive() {
  try {
    const res = await fetch(keyLocation, { cache: "no-store", redirect: "follow" });
    return res.ok && (await res.text()).trim() === key;
  } catch {
    return false;
  }
}
if (!args.has("--no-wait")) {
  const maxMinutes = 15;
  for (let i = 0; i <= maxMinutes * 2; i++) {
    if (await keyIsLive()) break;
    if (i === maxMinutes * 2) {
      console.error(`Key file is not live at ${keyLocation} after ${maxMinutes} minutes. Deploy first.`);
      process.exit(1);
    }
    if (i === 0) console.log("Waiting for the key file to go live (deploy in progress?)…");
    await new Promise((r) => setTimeout(r, 30_000));
  }
}

let failed = false;
for (let i = 0; i < urls.length; i += GROUP_SIZE) {
  if (i > 0) await new Promise((r) => setTimeout(r, PAUSE_MS));
  const batch = urls.slice(i, i + GROUP_SIZE);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList: batch }),
  });
  // 200 = received, 202 = received and key validation pending: both are success.
  const ok = res.status === 200 || res.status === 202;
  console.log(`${ok ? "OK " : "ERR"} ${res.status} ${res.statusText} — ${batch.length} URLs`);
  if (!ok) {
    failed = true;
    console.error((await res.text()).slice(0, 300));
    if (res.status === 403) console.error("403: key file not reachable or key mismatch.");
    if (res.status === 422) console.error("422: URLs do not match the host, or the key is invalid.");
    if (res.status === 429) {
      console.error("429: too many submissions. Stopping; do not retry right away.");
      break;
    }
  }
}
process.exit(failed ? 1 : 0);
