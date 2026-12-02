"use client";

import Link from "next/link";
import { ArrowRightIcon, LayersIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface StatusCounts {
  allocated: number;
  shortlisted: number;
  inReview: number;
  rejected: number;
  total: number;
}

const STATUS_META = [
  { key: "allocated" as const, label: "Allocated", color: "#10b981", dotClass: "bg-emerald-500" },
  { key: "shortlisted" as const, label: "Shortlisted", color: "#3b82f6", dotClass: "bg-blue-500" },
  { key: "inReview" as const, label: "In Review", color: "#f97316", dotClass: "bg-orange-500" },
  { key: "rejected" as const, label: "Rejected", color: "#64748b", dotClass: "bg-slate-500" },
];

export function ApplicationStatusCard({ statusCounts }: { statusCounts: StatusCounts }) {
  const chartData = STATUS_META.map((item) => ({
    name: item.label,
    value: statusCounts[item.key],
    color: item.color,
  })).filter((d) => d.value > 0);

  const hasApplications = statusCounts.total > 0;
  const displayData = hasApplications
    ? chartData
    : [{ name: "No applications", value: 1, color: "var(--muted)" }];

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <LayersIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Application Pipeline</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
            {statusCounts.total} total
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="relative size-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={displayData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={60}
                  paddingAngle={hasApplications && chartData.length > 1 ? 3 : 0}
                  strokeWidth={0}
                >
                  {displayData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                {hasApplications && (
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0];
                      return (
                        <div className="rounded-xl border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md">
                          <span className="font-semibold">{item.name}:</span>{" "}
                          <span className="tabular-nums">{item.value}</span>
                        </div>
                      );
                    }}
                  />
                )}
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-foreground tabular-nums leading-none">
                {statusCounts.total}
              </span>
              <span className="text-[10px] font-medium text-muted-foreground mt-1 tracking-wider">
                TOTAL
              </span>
            </div>
          </div>

          <div className="space-y-2.5 flex-1 min-w-0 text-xs">
            {STATUS_META.map((item) => {
              const count = statusCounts[item.key];
              const pct = hasApplications ? Math.round((count / statusCounts.total) * 100) : 0;
              return (
                <div key={item.key} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-muted-foreground truncate">
                    <span className={`size-2 rounded-full shrink-0 ${item.dotClass}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="font-semibold text-foreground tabular-nums shrink-0">
                    {count}{" "}
                    <span className="text-[10px] font-normal text-muted-foreground">({pct}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50">
        <Link
          href={ROUTES.student.applications}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>View Applications</span>
          <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
