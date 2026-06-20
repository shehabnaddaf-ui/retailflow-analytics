"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  LANGUAGE_STORAGE_KEY,
  type Language,
} from "@/constants/translations";
import {
  LanguageContext,
  useLanguageContextValue,
} from "@/hooks/useLanguage";

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  return localStorage.getItem(LANGUAGE_STORAGE_KEY) === "ar" ? "ar" : "en";
}

function applyDocumentLanguage(language: Language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dataset.language = language;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = readStoredLanguage();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync stored language after hydration
    setLanguageState(stored);
    applyDocumentLanguage(stored);
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    applyDocumentLanguage(next);
  }, []);

  useEffect(() => {
    applyDocumentLanguage(language);
  }, [language]);

  const value = useLanguageContextValue(language, setLanguage);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
