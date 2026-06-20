"use client";

import { MetricBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Badge";

type StatCardProps = {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down";
  vsLabel: string;
  icon: React.ReactNode;
  accent?: "violet" | "cyan" | "green" | "amber";
};

const accentGlow = {
  violet: "from-accent/20 to-transparent shadow-[0_0_40px_rgba(139,92,246,0.08)]",
  cyan: "from-accent-secondary/20 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.08)]",
  green: "from-success/20 to-transparent shadow-[0_0_40px_rgba(34,197,94,0.08)]",
  amber: "from-warning/20 to-transparent shadow-[0_0_40px_rgba(245,158,11,0.08)]",
};

export function StatCard({
  label,
  value,
  change,
  trend,
  vsLabel,
  icon,
  accent = "violet",
}: StatCardProps) {
  return (
    <Card
      className={`relative overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent/20 bg-gradient-to-br ${accentGlow[accent]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-secondary">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary md:text-3xl">
            {value}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <MetricBadge value={change} trend={trend} />
            <span className="text-xs text-text-secondary">{vsLabel}</span>
          </div>
        </div>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-primary/60 text-accent">
          {icon}
        </div>
      </div>
    </Card>
  );
}
