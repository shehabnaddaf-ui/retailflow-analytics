"use client";

import { LanguageProvider } from "@/hooks/LanguageProvider";
import { AuthProvider } from "@/hooks/useAuth";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>{children}</AuthProvider>
    </LanguageProvider>
  );
}
