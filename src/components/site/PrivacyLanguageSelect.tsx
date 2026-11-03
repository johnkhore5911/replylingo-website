import { useNavigate } from "@tanstack/react-router";
import { Globe } from "lucide-react";
import { PRIVACY_LANGS, PRIVACY_STORAGE_KEY } from "../../content/privacy/langs";

// Language dropdown for the privacy policy. A native <select> on purpose: it works with every
// screen reader, keyboard, mobile OS picker and right-to-left layout without extra code.
// An explicit choice (including English) is remembered, which also switches off the automatic
// "open in your browser's language" redirect on /privacy.
export function PrivacyLanguageSelect({ current, label }: { current: string; label: string }) {
  const navigate = useNavigate();

  const onChange = (next: string) => {
    try {
      window.localStorage.setItem(PRIVACY_STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode): the choice just is not remembered */
    }
    if (next === "en") navigate({ to: "/privacy" });
    else navigate({ to: "/$lang/privacy", params: { lang: next } });
  };

  return (
    <div className="mb-6 flex justify-center">
      <label className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm shadow-sm">
        <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="font-medium text-foreground">{label}</span>
        <select
          value={current}
          onChange={(e) => onChange(e.target.value)}
          className="cursor-pointer rounded-md bg-transparent py-0.5 font-semibold text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <option value="en">English</option>
          {PRIVACY_LANGS.map((l) => (
            <option key={l.lang} value={l.lang} lang={l.locale}>
              {l.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
