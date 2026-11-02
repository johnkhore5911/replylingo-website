// The language picker of the ReplyLingo app, grouped by region.
// Source: ReplyLingo_Backend/src/config/languages.js via ReplyLingo-Mobile/src/data/languages.json
// (110 entries, 55 with spoken voice replies, read 2026-11-02).
// [native name, English label used in the app, hasVoice, beta]. Native names are shown on every
// localized page so the list is useful to speakers of any language.
export type LangEntry = readonly [native: string, english: string, voice: boolean, beta: boolean];

export const LANGUAGE_REGIONS = {
  europe: [
    ["English", "English", true, false],
    ["Español", "Spanish", true, false],
    ["Français", "French", true, false],
    ["Deutsch", "German", true, false],
    ["Italiano", "Italian", true, false],
    ["Português", "Portuguese", true, false],
    ["Русский", "Russian", true, false],
    ["Українська", "Ukrainian", true, false],
    ["Nederlands", "Dutch", true, false],
    ["Polski", "Polish", true, false],
    ["Svenska", "Swedish", true, false],
    ["Norsk", "Norwegian", true, false],
    ["Dansk", "Danish", true, false],
    ["Suomi", "Finnish", true, false],
    ["Ελληνικά", "Greek", true, false],
    ["Čeština", "Czech", true, false],
    ["Magyar", "Hungarian", true, false],
    ["Română", "Romanian", true, false],
    ["Български", "Bulgarian", true, false],
    ["Català", "Catalan", true, false],
    ["Euskara", "Basque", true, false],
    ["Gaeilge", "Irish", false, true],
    ["Íslenska", "Icelandic", true, false],
    ["Српски", "Serbian", true, false],
    ["Eesti", "Estonian", true, false],
    ["Galego", "Galician", true, false],
    ["Hrvatski", "Croatian", true, false],
    ["Lietuvių", "Lithuanian", true, false],
    ["Latviešu", "Latvian", true, false],
    ["Slovenčina", "Slovak", true, false],
    ["Slovenščina", "Slovenian", true, false],
    ["Հայերեն", "Armenian", false, false],
    ["Беларуская", "Belarusian", false, false],
    ["Bosanski", "Bosnian", false, false],
    ["Македонски", "Macedonian", false, false],
    ["Cymraeg", "Welsh", false, false],
    ["Malti", "Maltese", false, false],
    ["Shqip", "Albanian", false, false],
    ["ქართული", "Georgian", false, false],
    ["Lëtzebuergesch", "Luxembourgish", false, false],
    ["ייִדיש", "Yiddish", false, false],
    ["Latina", "Latin", false, false],
    ["Brezhoneg", "Breton", false, true],
    ["Occitan", "Occitan", false, false],
    ["Føroyskt", "Faroese", false, false],
    ["Татарча", "Tatar", false, false],
    ["Башҡортса", "Bashkir", false, false],
  ],
  middleEast: [
    ["Türkçe", "Turkish", true, false],
    ["العربية", "Arabic", true, false],
    ["עברית", "Hebrew", true, false],
    ["فارسی", "Persian", false, false],
    ["Azərbaycanca", "Azerbaijani", false, false],
    ["پښتو", "Pashto", false, false],
    ["Kurdî", "Kurdish", false, false],
  ],
  centralAsia: [
    ["Қазақша", "Kazakh", false, false],
    ["Oʻzbekcha", "Uzbek", false, false],
    ["Тоҷикӣ", "Tajik", false, false],
    ["Türkmençe", "Turkmen", false, false],
    ["Кыргызча", "Kyrgyz", false, false],
    ["ئۇيغۇرچە", "Uyghur", false, true],
  ],
  southAsia: [
    ["हिन्दी", "Hindi", true, false],
    ["ਪੰਜਾਬੀ", "Punjabi", true, false],
    ["বাংলা", "Bengali", true, false],
    ["ગુજરાતી", "Gujarati", true, false],
    ["मराठी", "Marathi", true, false],
    ["தமிழ்", "Tamil", true, false],
    ["తెలుగు", "Telugu", true, false],
    ["ಕನ್ನಡ", "Kannada", true, false],
    ["മലയാളം", "Malayalam", true, false],
    ["اردو", "Urdu", true, false],
    ["नेपाली", "Nepali", false, false],
    ["سنڌي", "Sindhi", false, false],
    ["සිංහල", "Sinhala", false, false],
    ["অসমীয়া", "Assamese", false, false],
    ["ଓଡ଼ିଆ", "Odia", false, false],
    ["संस्कृतम्", "Sanskrit", false, true],
    ["བོད་སྐད།", "Tibetan", false, true],
  ],
  eastAsia: [
    ["中文", "Chinese", true, false],
    ["日本語", "Japanese", true, false],
    ["한국어", "Korean", true, false],
    ["粵語", "Cantonese", true, false],
    ["Монгол", "Mongolian", false, false],
  ],
  southeastAsia: [
    ["Tiếng Việt", "Vietnamese", true, false],
    ["ไทย", "Thai", true, false],
    ["Bahasa Indonesia", "Indonesian", true, false],
    ["Bahasa Melayu", "Malay", true, false],
    ["Filipino", "Filipino", true, false],
    ["မြန်မာ", "Burmese", false, false],
    ["ខ្មែរ", "Khmer", false, false],
    ["ລາວ", "Lao", false, false],
    ["Basa Jawa", "Javanese", false, false],
    ["Basa Sunda", "Sundanese", false, false],
  ],
  africa: [
    ["Kiswahili", "Swahili", true, false],
    ["አማርኛ", "Amharic", true, true],
    ["isiZulu", "Zulu", false, true],
    ["Afrikaans", "Afrikaans", true, false],
    ["Yorùbá", "Yoruba", false, true],
    ["Hausa", "Hausa", false, true],
    ["Igbo", "Igbo", false, true],
    ["Soomaali", "Somali", false, true],
    ["chiShona", "Shona", false, true],
    ["Lingála", "Lingala", false, true],
    ["Malagasy", "Malagasy", false, true],
    ["Kinyarwanda", "Kinyarwanda", false, true],
    ["isiXhosa", "Xhosa", false, true],
    ["Sesotho", "Sesotho", false, true],
    ["Setswana", "Tswana", false, true],
    ["ትግርኛ", "Tigrinya", false, true],
  ],
  americasOceania: [
    ["Māori", "Maori", false, false],
    ["Kreyòl ayisyen", "Haitian Creole", false, true],
  ],
} as const satisfies Record<string, readonly LangEntry[]>;

export type RegionKey = keyof typeof LANGUAGE_REGIONS;
export const REGION_ORDER: RegionKey[] = ["europe","middleEast","centralAsia","southAsia","eastAsia","southeastAsia","africa","americasOceania"];

export const LANGUAGE_COUNT = REGION_ORDER.reduce((n, k) => n + LANGUAGE_REGIONS[k].length, 0);
export const VOICE_COUNT = REGION_ORDER.reduce(
  (n, k) => n + LANGUAGE_REGIONS[k].filter((l) => l[2]).length,
  0,
);

// "Español (Spanish)"; just "English" when both names are the same.
export const fmtLang = ([native, english]: LangEntry): string =>
  native === english ? native : `${native} (${english})`;

// "A · B · C" lines for one region: languages with spoken replies, and text-reply-only ones.
export const regionLine = (k: RegionKey, voice = true): string =>
  LANGUAGE_REGIONS[k]
    .filter((l) => l[2] === voice)
    .map(fmtLang)
    .join(" · ");
