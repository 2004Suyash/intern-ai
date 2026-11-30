"use client";

import { AwardIcon, PieChartIcon } from "lucide-react";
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
import { CHART_COLORS } from "@/lib/constants";

interface StatusItem {
  name: string;
  value: number;
}

interface SectorItem {
  sector: string;
  internships: number;
  applications: number;
  allocations: number;
}

interface AnalyticsDistributionChartsProps {
  applicationStatusData: StatusItem[];
  allocationStatusData: StatusItem[];
  sectorData: SectorItem[];
}

export function AnalyticsDistributionCharts({
  applicationStatusData,
  allocationStatusData,
  sectorData,
}: AnalyticsDistributionChartsProps) {
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
            <div>
              <h3 className="text-base font-bold text-foreground">Application Pipeline Stages</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Live distribution of candidate flows
              </p>
            </div>
            <PieChartIcon className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="pt-6">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={applicationStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={45}
                  paddingAngle={4}
                  label={({ name, percent }: { name?: string; percent?: number }) =>
                    `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {applicationStatusData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0d1220",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                  formatter={(v) => [`${v}`, "Count"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
            <div>
              <h3 className="text-base font-bold text-foreground">Seat Allocation Status</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Breakdown of offer acceptances and confirmations
              </p>
            </div>
            <AwardIcon className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="pt-6">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={allocationStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={45}
                  paddingAngle={4}
                  label={({ name, percent }: { name?: string; percent?: number }) =>
                    `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {allocationStatusData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CHART_COLORS[(i + 3) % CHART_COLORS.length]}
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0d1220",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                  formatter={(v) => [`${v}`, "Count"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border/50 dark:border-white/5">
          <div>
            <h3 className="text-base font-bold text-foreground">Sector-wise Program Distribution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Cross-industry comparison of available seats, candidate interest, and final placements
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" /> Internships
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Applications
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-purple-500" /> Allocations
            </span>
          </div>
        </div>

        <div className="pt-6">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={sectorData} margin={{ top: 10, right: 10, left: -10, bottom: 45 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="sector" tick={{ fontSize: 10, angle: -25, textAnchor: "end", fill: "currentColor" }} opacity={0.7} />
              <YAxis tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0d1220",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="internships" name="Internships" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="applications" name="Applications" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="allocations" name="Allocations" fill="#a855f7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
