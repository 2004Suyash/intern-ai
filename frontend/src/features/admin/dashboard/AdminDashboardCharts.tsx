"use client";

import Link from "next/link";
import { ArrowRightIcon, AwardIcon, LayersIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { CHART_COLORS, ROUTES } from "@/lib/constants";

interface ChartEntry {
  name: string;
  value: number;
}

interface AdminDashboardChartsProps {
  sectorDistribution: ChartEntry[];
  allocationStatusData: ChartEntry[];
}

export function AdminDashboardCharts({
  sectorDistribution,
  allocationStatusData,
}: AdminDashboardChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm lg:col-span-2 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
            <div className="flex items-center gap-2">
              <LayersIcon className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">
                Internship Distribution by Industry Sector
              </h3>
            </div>
            <Link
              href={ROUTES.admin.internships}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
            >
              <span>View All Postings</span>
              <ArrowRightIcon className="size-3" />
            </Link>
          </div>

          <div className="mt-4">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={sectorDistribution.slice(0, 7)}
                margin={{ top: 10, right: 10, bottom: 40, left: -10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(13, 17, 28, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "1rem",
                    fontSize: "12px",
                    color: "#fff",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                  }}
                />
                <Bar dataKey="value" name="Internships" fill="var(--theme-color, #ea580c)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
            <div className="flex items-center gap-2">
              <AwardIcon className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">Allocation Status Ratio</h3>
            </div>
          </div>

          <div className="mt-4">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={allocationStatusData}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {allocationStatusData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(13, 17, 28, 0.95)",
                    borderColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "1rem",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </div>
  );
}
