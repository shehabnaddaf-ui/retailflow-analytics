"use client";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";

type TopbarProps = {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
};

export function Topbar({ title, subtitle, onMenuClick }: TopbarProps) {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-bg-primary/80 px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-accent/30 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
          aria-label={t.nav.openMenu}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <div>
          <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="hidden text-xs text-text-secondary sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <LanguageSwitcher />
        <div className="hidden h-8 w-px bg-border md:block" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <div className="hidden text-end sm:block">
            <p className="text-sm font-medium text-text-primary">{user.name}</p>
            <p className="text-[10px] text-text-secondary">{user.role}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="group flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-secondary text-xs font-bold text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            title={t.nav.signOut}
            aria-label={t.nav.signOut}
          >
            {initials}
          </button>
        </div>
      </div>
    </header>
  );
}
