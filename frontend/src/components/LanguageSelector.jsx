import { Globe } from "lucide-react";

export function LanguageSelector({
  language,
  onChange,
  supportedLanguages,
  label,
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm">
      <Globe className="h-4 w-4 text-navy-700 shrink-0" aria-hidden="true" />
      <label htmlFor="jansahayak-language-select" className="sr-only">
        {label}
      </label>
      <select
        id="jansahayak-language-select"
        value={language}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className="bg-transparent text-sm font-medium text-navy-900 focus:outline-none cursor-pointer pr-1"
      >
        {supportedLanguages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeLabel}
            {lang.code !== "en" ? ` (${lang.label})` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}
