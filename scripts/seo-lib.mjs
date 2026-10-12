import { fileURLToPath } from "node:url";
import path from "node:path";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SITE_URL = "https://www.replylingo.com";

// jiti is loaded lazily so scripts that only need ROOT/SITE_URL (indexnow.mjs)
// run with plain Node and no `npm install`.
export async function loadContent() {
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url);
  const mod = await jiti.import(path.join(ROOT, "src/content/i18n/index.ts"));
  const codes = await jiti.import(path.join(ROOT, "src/content/i18n/codes.ts"));
  return { ...mod, LANGUAGE_LINKS: codes.LANGUAGE_LINKS };
}

// Every localized URL path (hub + pages) for the registry.
export function localizedUrls(LANGUAGES) {
  const out = [];
  for (const l of LANGUAGES) {
    out.push({ path: `/${l.lang}`, lang: l, page: null });
    for (const p of l.pages) out.push({ path: `/${l.lang}/${p.slug}`, lang: l, page: p });
  }
  return out;
}
