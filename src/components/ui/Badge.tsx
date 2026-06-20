import type { ReactNode } from "react";

type MetricBadgeProps = {
  value: number;
  trend: "up" | "down";
  label?: string;
};

export function MetricBadge({ value, trend, label }: MetricBadgeProps) {
  const isUp = trend === "up";
  const color = isUp ? "text-success" : "text-danger";
  const bg = isUp ? "bg-success/10" : "bg-danger/10";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${color} ${bg}`}
    >
      <span aria-hidden="true">{isUp ? "↑" : "↓"}</span>
      {Math.abs(value)}%
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

type StatusBadgeProps = {
  status: "In Stock" | "Low Stock" | "Out of Stock";
  label: string;
};

const statusStyles = {
  "In Stock": "bg-success/10 text-success border-success/20",
  "Low Stock": "bg-warning/10 text-warning border-warning/20",
  "Out of Stock": "bg-danger/10 text-danger border-danger/20",
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
    >
      <span
        className={`me-1.5 h-1.5 w-1.5 rounded-full ${
          status === "In Stock"
            ? "bg-success"
            : status === "Low Stock"
              ? "bg-warning"
              : "bg-danger"
        }`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
  glow?: boolean;
};

export function Card({ children, className = "", glow = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-gradient-to-br from-bg-card to-bg-card/80 p-5 shadow-[0_4px_24px_rgba(0,0,0,0.25)] md:p-6 ${
        glow ? "ring-1 ring-accent/10" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
