// Static SEO invariants for the localized pages. Exit code 1 on any failure.
//   npm run seo:check
import fs from "node:fs";
import path from "node:path";
import { ROOT, SITE_URL, loadContent, localizedUrls } from "./seo-lib.mjs";

const { LANGUAGES, LANGUAGE_LINKS, hreflangSet } = await loadContent();
const errors = [];
const warns = [];
const err = (m) => errors.push(m);

// 1. codes.ts in sync with the registry
const a = LANGUAGES.map((l) => `${l.lang}:${l.locale}:${l.ui.languageName}`).join(",");
const b = LANGUAGE_LINKS.map((l) => `${l.lang}:${l.locale}:${l.name}`).join(",");
if (a !== b)
  err(`codes.ts LANGUAGE_LINKS out of sync with registry\n  registry: ${a}\n  codes:    ${b}`);

// 2. per-language / per-page checks
const absoluteUrl = (p) => `${SITE_URL}${p}`;
const routeFile = (enPath) =>
  enPath === "/" ? "src/routes/index.tsx" : `src/routes/${enPath.slice(1)}.tsx`;
const seenPaths = new Set();
const titles = new Set();
const descs = new Set();
for (const l of LANGUAGES) {
  if (l.dir !== "ltr" && l.dir !== "rtl") err(`${l.lang}: bad dir`);
  if (!l.hubFaqs.length || !l.hubSections.length) err(`${l.lang}: hub has no extra content`);
  for (const p of l.pages) {
    const urlPath = `/${l.lang}/${p.slug}`;
    if (seenPaths.has(urlPath)) err(`duplicate path ${urlPath}`);
    seenPaths.add(urlPath);
    if (!/^[a-z0-9-]+$/.test(p.slug)) err(`${urlPath}: slug must be lowercase ascii/hyphen`);
    if (p.enPath && !fs.existsSync(path.join(ROOT, routeFile(p.enPath))))
      err(`${urlPath}: enPath ${p.enPath} has no English route`);
    for (const r of p.related)
      if (!l.pages.some((x) => x.slug === r)) err(`${urlPath}: related "${r}" does not exist`);
    if (p.faqs.length < 3) err(`${urlPath}: fewer than 3 FAQs`);
    if (p.sections.length < 3) err(`${urlPath}: thin content (<3 sections)`);
    if (p.title.length > 60) warns.push(`${urlPath}: title ${p.title.length} chars (>60)`);
    if (p.description.length > 155)
      warns.push(`${urlPath}: description ${p.description.length} chars (>155)`);
    if (titles.has(p.title)) err(`${urlPath}: duplicate title`);
    if (descs.has(p.description)) err(`${urlPath}: duplicate description`);
    titles.add(p.title);
    descs.add(p.description);
  }
}

// 2b. every English page that localized pages point to must emit the same hreflang cluster
const enPaths = new Set(["/", ...LANGUAGES.flatMap((l) => l.pages.map((p) => p.enPath).filter(Boolean))]);
for (const enPath of enPaths) {
  const file = path.join(
    ROOT,
    enPath === "/" ? "src/routes/index.tsx" : `src/routes/${enPath.slice(1)}.tsx`,
  );
  if (!fs.existsSync(file)) continue; // reported above
  const src = fs.readFileSync(file, "utf8");
  if (!src.includes("hreflangSet(")) err(`English route ${enPath} does not emit hreflangSet(...)`);
  if (!src.includes(`"${enPath}"`) && enPath !== "/")
    err(`English route ${enPath}: hreflangSet path mismatch`);
}

// 3. hreflang: every referenced URL exists, sets are reciprocal, include en + x-default
const existing = new Set(["/", ...localizedUrls(LANGUAGES).map((u) => u.path)]);
for (const f of fs.readdirSync(path.join(ROOT, "src/routes")))
  if (f.endsWith(".tsx") && !f.startsWith("$") && !f.startsWith("__"))
    existing.add(f === "index.tsx" ? "/" : `/${f.replace(".tsx", "")}`);
const setFor = (enPath) =>
  hreflangSet(absoluteUrl, enPath)
    .map((x) => `${x.hrefLang}=${x.href}`)
    .sort()
    .join("|");
const all = localizedUrls(LANGUAGES);
for (const u of all) {
  if (u.page && !u.page.enPath) continue; // native page: self-only hreflang, nothing to reciprocate
  const enPath = u.page ? u.page.enPath : "/";
  const set = hreflangSet(absoluteUrl, enPath);
  for (const h of set) {
    const hp = h.href.replace(SITE_URL, "") || "/";
    if (!existing.has(hp)) err(`${u.path}: hreflang ${h.hrefLang} -> ${hp} does not exist`);
  }
  const langs = set.map((s) => s.hrefLang);
  if (!langs.includes("en") || !langs.includes("x-default")) err(`${u.path}: missing en/x-default`);
  if (!langs.includes(u.lang.locale))
    err(`${u.path}: hreflang set lacks own locale ${u.lang.locale}`);
  if (new Set(langs).size !== langs.length) err(`${u.path}: duplicate hreflang values`);
  // reciprocity: every sibling resolves to the identical set
  for (const h of set) {
    const sib = all.find((x) => absoluteUrl(x.path) === h.href);
    if (sib && setFor(sib.page ? sib.page.enPath : "/") !== setFor(enPath))
      err(`${u.path}: hreflang not reciprocal with ${sib.path}`);
  }
}

// 4. sitemap + llms.txt
const sm = fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
const smLocs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const dup = smLocs.filter((x, i) => smLocs.indexOf(x) !== i);
if (dup.length) err(`sitemap duplicates: ${dup.join(", ")}`);
const codesRe = new RegExp(`^${SITE_URL}/(${LANGUAGES.map((l) => l.lang).join("|")})(/|$)`);
const smLocalized = smLocs.filter((x) => codesRe.test(x)).sort();
const expected = all.map((u) => absoluteUrl(u.path)).sort();
if (JSON.stringify(smLocalized) !== JSON.stringify(expected))
  err("sitemap localized URLs differ from registry. Run npm run seo:sync.");
for (const loc of smLocs) {
  const p = loc.replace(SITE_URL, "") || "/";
  if (!existing.has(p)) err(`sitemap lists nonexistent URL ${loc}`);
}
const llms = fs.readFileSync(path.join(ROOT, "public/llms.txt"), "utf8");
for (const e of expected)
  if (!llms.includes(`(${e})`)) err(`llms.txt missing ${e}. Run npm run seo:sync.`);

warns.forEach((w) => console.warn("warn:", w));
if (errors.length) {
  errors.forEach((e) => console.error("FAIL:", e));
  process.exit(1);
}
console.log(
  `seo:check OK — ${LANGUAGES.length} languages, ${expected.length} localized URLs, ${warns.length} warnings`,
);
