"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { useLanguage } from "@/hooks/useLanguage";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout title={t.settings.title} subtitle={t.settings.subtitle}>
      <ProfileForm />
    </DashboardLayout>
  );
}
