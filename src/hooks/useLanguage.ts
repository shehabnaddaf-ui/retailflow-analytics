"use client";

import {
  createContext,
  useContext,
  useMemo,
} from "react";
import {
  translations,
  type Language,
  type Translations,
} from "@/constants/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
  isRtl: boolean;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function useLanguageContextValue(
  language: Language,
  setLanguage: (language: Language) => void
): LanguageContextValue {
  return useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
      isRtl: language === "ar",
    }),
    [language, setLanguage]
  );
}
