"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/data";

export function LoginCard() {
  const { t } = useLanguage();
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const ok = login(email, password, remember);
      if (ok) {
        router.push("/dashboard");
      } else {
        setError(t.login.error);
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary text-lg font-bold text-white shadow-[0_8px_32px_rgba(139,92,246,0.35)]">
          RF
        </div>
        <h1 className="text-2xl font-bold text-text-primary">{t.login.title}</h1>
        <p className="mt-2 text-sm text-text-secondary">{t.login.subtitle}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border bg-gradient-to-b from-bg-card to-bg-primary p-6 shadow-[0_16px_48px_rgba(0,0,0,0.4)] md:p-8"
      >
        <div className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-primary">
              {t.login.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full rounded-lg border border-border bg-bg-primary/80 px-4 py-3 text-sm text-text-primary transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-text-primary">
              {t.login.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-border bg-bg-primary/80 px-4 py-3 text-sm text-text-primary transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-border bg-bg-primary accent-accent"
            />
            <span className="text-sm text-text-secondary">{t.login.remember}</span>
          </label>

          {error && (
            <p role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-accent to-accent-secondary py-3 text-sm font-semibold text-white transition-all hover:shadow-[0_8px_24px_rgba(139,92,246,0.35)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {loading ? "…" : t.login.submit}
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-text-secondary">{t.login.demoHint}</p>
      </form>
    </div>
  );
}
