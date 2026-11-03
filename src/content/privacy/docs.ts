// All translated privacy policies, keyed by URL prefix. Imported only by the /<lang>/privacy route
// (and the SEO scripts), so the 20 translations never load on other pages.
import type { PrivacyDoc } from "./types";
import { ar } from "./ar";
import { bn } from "./bn";
import { de } from "./de";
import { es } from "./es";
import { fa } from "./fa";
import { fr } from "./fr";
import { hi } from "./hi";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { pa } from "./pa";
import { pl } from "./pl";
import { pt } from "./pt";
import { ru } from "./ru";
import { tr } from "./tr";
import { uk } from "./uk";
import { ur } from "./ur";
import { zh } from "./zh";

export const PRIVACY_DOCS: Record<string, PrivacyDoc> = {
  ar,
  bn,
  de,
  es,
  fa,
  fr,
  hi,
  id,
  it,
  ja,
  ko,
  nl,
  pa,
  pl,
  pt,
  ru,
  tr,
  uk,
  ur,
  zh,
};
