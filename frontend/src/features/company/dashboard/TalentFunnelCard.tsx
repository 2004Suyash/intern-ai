"use client";

import Link from "next/link";
import { ArrowRightIcon, UsersIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface PipelineCounts {
  applied: number;
  shortlisted: number;
  allocated: number;
  total: number;
}

export function TalentFunnelCard({ pipeline }: { pipeline: PipelineCounts }) {
  const legendItems = [
    { label: "Applied", count: pipeline.applied, color: "#3b82f6", dotClass: "bg-blue-500" },
    { label: "Shortlisted", count: pipeline.shortlisted, color: "#f59e0b", dotClass: "bg-amber-500" },
    { label: "Allocated", count: pipeline.allocated, color: "#10b981", dotClass: "bg-emerald-500" },
  ];

  const activeSegments = legendItems.filter((item) => item.count > 0);
  const chartData =
    pipeline.total > 0
      ? activeSegments.map((item) => ({
          name: item.label,
          value: item.count,
          color: item.color,
        }))
      : [{ name: "No candidates", value: 1, color: "var(--muted)" }];

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <UsersIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Talent Funnel</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
            {pipeline.total} total
          </span>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-around gap-5">
          <div className="relative size-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={60}
                  paddingAngle={pipeline.total > 0 && activeSegments.length > 1 ? 3 : 0}
                  strokeWidth={0}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                {pipeline.total > 0 && (
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0];
                      return (
                        <div className="rounded-lg border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md">
                          <span className="font-semibold">{item.name}:</span>{" "}
                          <span className="tabular-nums">{item.value}</span>
                        </div>
                      );
                    }}
                  />
                )}
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-bold text-foreground tabular-nums leading-none">
                {pipeline.total}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mt-1">
                Applicants
              </span>
            </div>
          </div>

          <div className="space-y-2.5 w-full max-w-[160px]">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${item.dotClass}`} />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>
                <span className="font-semibold text-foreground tabular-nums">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 text-center">
        <Link
          href={ROUTES.company.applications}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Review Candidate Applications</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
