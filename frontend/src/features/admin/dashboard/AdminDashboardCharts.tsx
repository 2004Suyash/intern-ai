"use client";

import Link from "next/link";
import { ArrowRightIcon, AwardIcon, LayersIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface ChartEntry {
  name: string;
  value: number;
}

interface AdminDashboardChartsProps {
  sectorDistribution: ChartEntry[];
  allocationStatusData: ChartEntry[];
}

const STATUS_COLORS: Record<string, { hex: string; dot: string }> = {
  Approved: { hex: "#10b981", dot: "bg-emerald-500" },
  Pending: { hex: "#f59e0b", dot: "bg-amber-500" },
  Recommended: { hex: "#3b82f6", dot: "bg-blue-500" },
  Rejected: { hex: "#f43f5e", dot: "bg-rose-500" },
};

const FALLBACK_COLORS = ["#f97316", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

export function AdminDashboardCharts({
  sectorDistribution,
  allocationStatusData,
}: AdminDashboardChartsProps) {
  const sectors = sectorDistribution.slice(0, 6);
  const totalAllocations = allocationStatusData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: Horizontal Sector Bar Chart (avoids rotated labels) */}
      <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm lg:col-span-7 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <LayersIcon className="size-4 text-orange-500" />
                <h3 className="text-sm font-semibold text-foreground">
                  Internships by Industry Sector
                </h3>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Active internship volume across top hiring domains
              </p>
            </div>
            <Link
              href={ROUTES.admin.internships}
              className="text-xs font-medium text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
            >
              <span>All Postings</span>
              <ArrowRightIcon className="size-3" />
            </Link>
          </div>

          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sectors}
                layout="vertical"
                margin={{ top: 4, right: 16, bottom: 4, left: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="currentColor"
                  className="text-border"
                />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={150}
                  tick={{ fill: "var(--foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.35 }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload as ChartEntry;
                    return (
                      <div className="rounded-xl border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-lg">
                        <p className="font-semibold">{row.name}</p>
                        <p className="mt-0.5 text-muted-foreground">
                          Postings:{" "}
                          <span className="font-semibold text-foreground tabular-nums">
                            {row.value}
                          </span>
                        </p>
                      </div>
                    );
                  }}
                />
                <Bar
                  dataKey="value"
                  name="Internships"
                  fill="#f97316"
                  radius={[0, 6, 6, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      {/* Right: Allocation Status Donut */}
      <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm lg:col-span-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <AwardIcon className="size-4 text-orange-500" />
              <h3 className="text-sm font-semibold text-foreground">Allocation Status</h3>
            </div>
            <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
              {totalAllocations} total
            </span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-around gap-5">
            <div className="relative size-40 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={68}
                    paddingAngle={allocationStatusData.length > 1 ? 3 : 0}
                    strokeWidth={0}
                    dataKey="value"
                  >
                    {allocationStatusData.map((entry, i) => {
                      const fill =
                        STATUS_COLORS[entry.name]?.hex ??
                        FALLBACK_COLORS[i % FALLBACK_COLORS.length];
                      return <Cell key={entry.name} fill={fill} />;
                    })}
                  </Pie>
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
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-foreground tabular-nums leading-none">
                  {totalAllocations}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mt-1">
                  Allocations
                </span>
              </div>
            </div>

            <div className="space-y-2.5 w-full max-w-[170px]">
              {allocationStatusData.map((entry, i) => {
                const dotClass = STATUS_COLORS[entry.name]?.dot;
                const fallbackHex = FALLBACK_COLORS[i % FALLBACK_COLORS.length];
                return (
                  <div key={entry.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      {dotClass ? (
                        <span className={`size-2.5 rounded-full shrink-0 ${dotClass}`} />
                      ) : (
                        <span
                          className="size-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: fallbackHex }}
                        />
                      )}
                      <span className="text-muted-foreground truncate">{entry.name}</span>
                    </div>
                    <span className="font-semibold text-foreground tabular-nums">
                      {entry.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Seat match pipeline</span>
          <Link
            href={ROUTES.admin.allocations}
            className="font-medium text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Review Allocations</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
