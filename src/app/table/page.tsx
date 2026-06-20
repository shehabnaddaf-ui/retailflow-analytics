"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DataTable } from "@/components/dashboard/DataTable";
import { useLanguage } from "@/hooks/useLanguage";

export default function TablePage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout title={t.table.title} subtitle={t.table.subtitle}>
      <DataTable />
    </DashboardLayout>
  );
}
