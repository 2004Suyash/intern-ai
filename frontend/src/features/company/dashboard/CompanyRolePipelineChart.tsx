"use client";

import Link from "next/link";
import { ArrowRightIcon, BarChart3Icon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import type { Application } from "@/types/application";
import type { Internship } from "@/types/internship";

interface CompanyRolePipelineChartProps {
  internships: Internship[];
  applications: Application[];
}

function shortTitle(title: string, max = 18) {
  return title.length > max ? `${title.slice(0, max - 1)}…` : title;
}

export function CompanyRolePipelineChart({
  internships,
  applications,
}: CompanyRolePipelineChartProps) {
  const data = internships.slice(0, 5).map((internship) => {
    const roleApps = applications.filter((a) => a.internshipId === internship.id);
    const approved = roleApps.filter((a) => a.status === "Allocated").length;
    return {
      name: shortTitle(internship.title.replace(/ Intern$/i, "")),
      fullTitle: internship.title,
      applicants: roleApps.length,
      approved,
      seats: internship.availableSeats,
    };
  });

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3Icon className="size-4 text-orange-500" />
              <h3 className="text-sm font-semibold text-foreground">Role Application Overview</h3>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Live applicant volume vs open seats per internship role
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-muted-foreground">
              <span className="size-2 rounded-full bg-orange-500" />
              Applicants
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-muted-foreground">
              <span className="size-2 rounded-full bg-emerald-500" />
              Approved
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-muted-foreground">
              <span className="size-2 rounded-full bg-blue-500" />
              Open Seats
            </span>
          </div>
        </div>

        <div className="mt-4 h-56 w-full">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="currentColor"
                  className="text-border"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)", opacity: 0.35 }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload as (typeof data)[number];
                    return (
                      <div className="rounded-xl border border-border bg-popover p-3 text-xs text-popover-foreground shadow-md space-y-1">
                        <p className="font-semibold text-foreground">{row.fullTitle}</p>
                        <div className="flex items-center gap-3 pt-0.5 tabular-nums">
                          <span className="text-orange-500 font-medium">
                            Applicants: {row.applicants}
                          </span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                            Approved: {row.approved}
                          </span>
                          <span className="text-blue-500 font-medium">Seats: {row.seats}</span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Bar dataKey="applicants" fill="#f97316" radius={[5, 5, 0, 0]} maxBarSize={22} />
                <Bar dataKey="approved" fill="#10b981" radius={[5, 5, 0, 0]} maxBarSize={22} />
                <Bar dataKey="seats" fill="#3b82f6" radius={[5, 5, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              Post an internship to view role analytics.
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">
          Showing <strong className="text-foreground tabular-nums">{data.length}</strong> active
          postings
        </span>
        <Link
          href={ROUTES.company.internships}
          className="font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Manage Internships</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
