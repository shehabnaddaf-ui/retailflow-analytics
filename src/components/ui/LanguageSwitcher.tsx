"use client";

import { useLanguage } from "@/hooks/useLanguage";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-lg border border-border bg-bg-card/60 p-0.5 backdrop-blur-sm"
      role="group"
      aria-label={language === "en" ? t.nav.switchToArabic : t.nav.switchToEnglish}
    >
      {(["en", "ar"] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            language === lang
              ? "bg-gradient-to-r from-accent to-accent-secondary text-white shadow-[0_2px_16px_rgba(139,92,246,0.35)]"
              : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
