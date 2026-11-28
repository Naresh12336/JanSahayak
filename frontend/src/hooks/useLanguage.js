
import { useEffect, useState } from "react";
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from "../services/translations";
import { fetchLanguages } from "../services/api";

const UI_STORAGE_KEY = "jansahayak.preferred_language";
const VOICE_STORAGE_KEY = "jansahayak.voice_language";

const VALID_UI_CODES = new Set(
  SUPPORTED_LANGUAGES.map((item) => item.code)
);

function getSavedLanguage(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function saveLanguage(key, code) {
  try {
    window.localStorage.setItem(key, code);
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

export function useLanguage() {
  // Interface language: only languages with available translations.
  const [language, setLanguageState] = useState(() => {
    const saved = getSavedLanguage(UI_STORAGE_KEY, "en");
    return VALID_UI_CODES.has(saved) ? saved : "en";
  });

  // Voice language: populated from the backend language catalogue.
  const [voiceLanguages, setVoiceLanguages] = useState([]);
  const [voiceLanguagesLoading, setVoiceLanguagesLoading] = useState(true);
  const [voiceLanguagesError, setVoiceLanguagesError] = useState(null);

  const [voiceLanguage, setVoiceLanguageState] = useState(() =>
    getSavedLanguage(VOICE_STORAGE_KEY, "en")
  );

  useEffect(() => {
    document.documentElement.lang = language;
    saveLanguage(UI_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    let active = true;

    async function loadLanguages() {
      try {
        const languages = await fetchLanguages();

        if (!active) return;

        setVoiceLanguages(languages);

        const saved = getSavedLanguage(VOICE_STORAGE_KEY, "en");
        const validCodes = new Set(languages.map((item) => item.code));

        const selectedCode = validCodes.has(saved) ? saved : "en";

        setVoiceLanguageState(selectedCode);
        saveLanguage(VOICE_STORAGE_KEY, selectedCode);
        setVoiceLanguagesError(null);
      } catch (error) {
        if (!active) return;

        setVoiceLanguagesError(error.message);
      } finally {
        if (active) {
          setVoiceLanguagesLoading(false);
        }
      }
    }

    loadLanguages();

    return () => {
      active = false;
    };
  }, []);

  const setLanguage = (code) => {
    if (VALID_UI_CODES.has(code)) {
      setLanguageState(code);
    }
  };

  const setVoiceLanguage = (code) => {
    const isAvailableInCatalogue = voiceLanguages.some(
      (item) => item.code === code
    );

    if (isAvailableInCatalogue) {
      setVoiceLanguageState(code);
      saveLanguage(VOICE_STORAGE_KEY, code);
    }
  };

  return {
    // Existing interface-language properties.
    language,
    setLanguage,
    t: TRANSLATIONS[language] || TRANSLATIONS.en,
    supportedLanguages: SUPPORTED_LANGUAGES,

    // New voice-language properties.
    voiceLanguage,
    setVoiceLanguage,
    voiceLanguages,
    voiceLanguagesLoading,
    voiceLanguagesError,
  };
}
