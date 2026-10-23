// Tells Bing (and other IndexNow search engines: Yandex, Naver, Seznam…) that
// your pages exist or changed, so they are crawled within hours instead of weeks.
//
//   npm run indexnow             submit every URL in public/sitemap.xml
//   npm run indexnow -- --dry-run   show what would be sent, send nothing
//   npm run indexnow -- --no-wait   skip the "is the key file live yet?" check
//   npm run indexnow -- --file=docs/indexnow-batch1-urls.txt   submit only the URLs in a file
//
// The key is the name of the 32-character file in public/ (e.g. public/<key>.txt,
// whose content is the same key). Search engines fetch that file from your site
// to prove you own it, so it must be live before submitting.
import fs from "node:fs";
import path from "node:path";
import { ROOT, SITE_URL } from "./seo-lib.mjs";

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

// --file=<path> submits only the URLs listed in that text file (one per line)
// instead of the whole sitemap, e.g. --file=docs/indexnow-batch1-urls.txt
const fileArg = process.argv.slice(2).find((a) => a.startsWith("--file="));
const sitemap = fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
const urls = fileArg
  ? fs
      .readFileSync(path.resolve(ROOT, fileArg.slice("--file=".length)), "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
  : [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
const bad = urls.filter((u) => new URL(u).host !== HOST);
if (bad.length) throw new Error(`Sitemap has URLs outside ${HOST}: ${bad.slice(0, 3).join(", ")}`);
if (!urls.length) throw new Error("No URLs found in public/sitemap.xml");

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
for (let i = 0; i < urls.length; i += 10_000) {
  const batch = urls.slice(i, i + 10_000);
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
    if (res.status === 429) console.error("429: too many submissions, try again later.");
  }
}
process.exit(failed ? 1 : 0);
