"use client";

import type { ReactNode } from "react";
import { Card } from "@/components/ui/Badge";

type ChartCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
};

export function ChartCard({ title, subtitle, children, action }: ChartCardProps) {
  return (
    <Card className="flex flex-col" glow>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">{title}</h3>
          {subtitle && (
            <p className="mt-1 text-xs text-text-secondary">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      <div className="min-h-[260px] flex-1 w-full">{children}</div>
    </Card>
  );
}
