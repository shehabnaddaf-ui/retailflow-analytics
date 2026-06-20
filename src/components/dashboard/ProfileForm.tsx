"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { Card } from "@/components/ui/Badge";
import type { UserProfile } from "@/lib/data";

export function ProfileForm() {
  const { t } = useLanguage();
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState<UserProfile>(user);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = form.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="max-w-2xl" glow>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-text-primary">{t.settings.profile}</h2>
        <p className="mt-1 text-sm text-text-secondary">{t.settings.profileHint}</p>
      </div>

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary text-xl font-bold text-white">
          {initials}
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">{t.settings.avatar}</p>
          <p className="text-xs text-text-secondary">{t.settings.avatarHint}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {(
          [
            ["name", t.settings.name],
            ["email", t.settings.email],
            ["company", t.settings.company],
            ["role", t.settings.role],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <label htmlFor={key} className="mb-1.5 block text-sm font-medium text-text-primary">
              {label}
            </label>
            <input
              id={key}
              type={key === "email" ? "email" : "text"}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full rounded-lg border border-border bg-bg-primary/80 px-4 py-3 text-sm text-text-primary transition-colors focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        ))}

        {saved && (
          <p role="status" className="rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-sm text-success">
            {t.settings.saved}
          </p>
        )}

        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-accent to-accent-secondary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-[0_8px_24px_rgba(139,92,246,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {t.settings.save}
        </button>
      </form>
    </Card>
  );
}
