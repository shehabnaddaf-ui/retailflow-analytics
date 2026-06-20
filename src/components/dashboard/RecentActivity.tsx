"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { sales } from "@/lib/data";
import { Card } from "@/components/ui/Badge";

export function RecentActivity() {
  const { t } = useLanguage();

  return (
    <Card className="h-full" glow>
      <div className="mb-5">
        <h3 className="text-base font-semibold text-text-primary">
          {t.dashboard.recentActivity}
        </h3>
        <p className="mt-1 text-xs text-text-secondary">
          {t.dashboard.activitySubtitle}
        </p>
      </div>
      <ul className="space-y-3">
        {sales.recentActivity.map((item) => (
          <li
            key={item.id}
            className="flex gap-3 rounded-lg border border-border/60 bg-bg-primary/40 p-3 transition-colors hover:border-accent/20 hover:bg-bg-primary/60"
          >
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                item.type === "sale"
                  ? "bg-accent/15 text-accent"
                  : "bg-accent-secondary/15 text-accent-secondary"
              }`}
            >
              {item.type === "sale" ? "$" : "↻"}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-text-primary">{item.title}</p>
                <span className="shrink-0 text-[10px] text-text-secondary">
                  {item.time}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-text-secondary">
                {item.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
