"use client";

import Link from "next/link";
import { ArrowUpRightIcon, CheckCircle2Icon, CompassIcon, SparklesIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ROUTES } from "@/lib/constants";

interface AnalyticsSkillsAndStatesProps {
  skillDemand: { name: string; value: number }[];
  stateData: { state: string; students: number; internships: number; allocations: number }[];
  summary: { averageMatchScore: number; seatUtilization: number };
}

export function AnalyticsSkillsAndStates({
  skillDemand,
  stateData,
  summary,
}: AnalyticsSkillsAndStatesProps) {
  const governanceMetrics = [
    {
      label: "Average AI Match Score",
      value: `${summary.averageMatchScore.toFixed(1)}%`,
      sub: "Gale-Shapley precision rate across student choices",
      badge: "Optimal",
      color: "text-blue-500",
      ring: "bg-blue-500/10 border-blue-500/20",
    },
    {
      label: "Candidate Suitability",
      value: "84.2%",
      sub: "Calculated skill overlap with corporate specifications",
      badge: "High",
      color: "text-emerald-500",
      ring: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Technical Assessment Pass Rate",
      value: "76.4%",
      sub: "Aptitude & domain verification assessment completion",
      badge: "Solid",
      color: "text-cyan-500",
      ring: "bg-cyan-500/10 border-cyan-500/20",
    },
    {
      label: "Multi-factor Preference Alignment",
      value: "78.9%",
      sub: "Optimal location, domain stipend, and work-mode match",
      badge: "Balanced",
      color: "text-purple-500",
      ring: "bg-purple-500/10 border-purple-500/20",
    },
    {
      label: "Corporate Seat Utilization",
      value: `${summary.seatUtilization}%`,
      sub: "Active absorption of approved corporate internship quotas",
      badge: "Active",
      color: "text-amber-500",
      ring: "bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Aadhaar eKYC Verified Ratio",
      value: "92.6%",
      sub: "National identity verification completed prior to allocation",
      badge: "Compliant",
      color: "text-rose-500",
      ring: "bg-rose-500/10 border-rose-500/20",
    },
  ];

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
            <div>
              <h3 className="text-base font-bold text-foreground">
                Top In-Demand National Competencies
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Most sought-after technical skills by host corporate partners
              </p>
            </div>
            <SparklesIcon className="h-5 w-5 text-amber-400" />
          </div>

          <div className="pt-6">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={skillDemand} layout="vertical" margin={{ top: 0, right: 20, left: 80, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "currentColor" }} domain={[0, 100]} opacity={0.6} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "currentColor" }} opacity={0.8} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0d1220",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                  formatter={(v) => [`${v}%`, "Industry Demand"]}
                />
                <Bar dataKey="value" name="Demand" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-6 shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-border/50 dark:border-white/5">
              <div>
                <h3 className="text-base font-bold text-foreground">State-wise Participation</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Regional geographic reach and allocation counts
                </p>
              </div>
              <CompassIcon className="h-5 w-5 text-cyan-400" />
            </div>

            <div className="pt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/50 dark:border-white/10">
                    <th className="pb-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      State / UT
                    </th>
                    <th className="pb-2.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Students
                    </th>
                    <th className="pb-2.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Seats
                    </th>
                    <th className="pb-2.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Allocated
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30 dark:divide-white/5">
                  {stateData.slice(0, 6).map((row) => (
                    <tr key={row.state} className="hover:bg-muted/40 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-2.5 font-medium text-foreground flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {row.state}
                      </td>
                      <td className="py-2.5 text-right text-muted-foreground">
                        {row.students.toLocaleString()}
                      </td>
                      <td className="py-2.5 text-right text-muted-foreground">
                        {row.internships.toLocaleString()}
                      </td>
                      <td className="py-2.5 text-right font-bold text-primary">
                        {row.allocations.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-border/40 dark:border-white/5 flex items-center justify-between text-xs text-muted-foreground">
            <span>Showing top participating Indian states</span>
            <Link
              href={ROUTES.admin.reports}
              className="text-primary hover:underline font-medium inline-flex items-center gap-1"
            >
              Full State Ledger <ArrowUpRightIcon className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-foreground mb-4">Governance &amp; Performance Index</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {governanceMetrics.map((m) => (
            <div
              key={m.label}
              className="relative overflow-hidden rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-5 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${m.ring} ${m.color}`}
                >
                  {m.badge}
                </span>
                <CheckCircle2Icon className={`h-4 w-4 ${m.color}`} />
              </div>
              <p className="text-3xl font-black text-foreground tracking-tight">{m.value}</p>
              <p className="text-xs font-bold text-foreground mt-1">{m.label}</p>
              <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
