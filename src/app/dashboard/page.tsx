"use client";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { RevenueChart, OrdersChart } from "@/components/charts/DashboardCharts";
import { useLanguage } from "@/hooks/useLanguage";
import { kpiStats } from "@/lib/data";

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout title={t.dashboard.title} subtitle={t.dashboard.subtitle}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label={t.dashboard.revenue}
            value={`$${kpiStats.totalRevenue.value.toLocaleString()}`}
            change={kpiStats.totalRevenue.change}
            trend={kpiStats.totalRevenue.trend}
            vsLabel={t.dashboard.vsLastMonth}
            accent="violet"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
            }
          />
          <StatCard
            label={t.dashboard.orders}
            value={kpiStats.monthlyOrders.value.toLocaleString()}
            change={kpiStats.monthlyOrders.change}
            trend={kpiStats.monthlyOrders.trend}
            vsLabel={t.dashboard.vsLastMonth}
            accent="cyan"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
              </svg>
            }
          />
          <StatCard
            label={t.dashboard.inventory}
            value={kpiStats.inventoryItems.value.toLocaleString()}
            change={kpiStats.inventoryItems.change}
            trend={kpiStats.inventoryItems.trend}
            vsLabel={t.dashboard.vsLastMonth}
            accent="green"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
              </svg>
            }
          />
          <StatCard
            label={t.dashboard.lowStock}
            value={String(kpiStats.lowStockProducts.value)}
            change={kpiStats.lowStockProducts.change}
            trend={kpiStats.lowStockProducts.trend}
            vsLabel={t.dashboard.vsLastMonth}
            accent="amber"
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" />
              </svg>
            }
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <RevenueChart />
            <OrdersChart />
          </div>
          <RecentActivity />
        </div>
      </div>
    </DashboardLayout>
  );
}
