import { useEffect, useState } from "react";
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from "../services/translations";

const STORAGE_KEY = "jansahayak.preferred_language";
const VALID_CODES = new Set(SUPPORTED_LANGUAGES.map((item) => item.code));

export function useLanguage() {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved && VALID_CODES.has(saved) ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [language]);

  const setLanguage = (code) => {
    if (VALID_CODES.has(code)) {
      setLanguageState(code);
    }
  };

  return {
    language,
    setLanguage,
    t: TRANSLATIONS[language] || TRANSLATIONS.en,
    supportedLanguages: SUPPORTED_LANGUAGES,
  };
}
