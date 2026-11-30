"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface TimeSeriesPoint {
  date: string;
  value: number;
}

interface AnalyticsTimeChartsProps {
  applicationsOverTime: TimeSeriesPoint[];
  allocationsOverTime: TimeSeriesPoint[];
}

export function AnalyticsTimeCharts({
  applicationsOverTime,
  allocationsOverTime,
}: AnalyticsTimeChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              <h3 className="text-base font-bold text-foreground">Applications Velocity</h3>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Daily submission throughput across all nationwide domains
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
            Live Feed
          </span>
        </div>

        <div className="pt-6">
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={applicationsOverTime} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="appColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.6} />
              <YAxis tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0d1220",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5)",
                }}
              />
              <Area type="monotone" dataKey="value" name="Applications" stroke="#3b82f6" fill="url(#appColor)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="text-base font-bold text-foreground">Seat Allocation Momentum</h3>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Cumulative algorithmic matches confirmed &amp; locked
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            Verified
          </span>
        </div>

        <div className="pt-6">
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={allocationsOverTime} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="allocColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.6} />
              <YAxis tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0d1220",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5)",
                }}
              />
              <Area type="monotone" dataKey="value" name="Allocations" stroke="#10b981" fill="url(#allocColor)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
