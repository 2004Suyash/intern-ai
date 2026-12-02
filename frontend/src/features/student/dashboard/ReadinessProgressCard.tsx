"use client";

import Link from "next/link";
import { ArrowRightIcon, SparklesIcon, TrendingUpIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ReadinessProgressCardProps {
  readiness: {
    overallReadiness: number;
    skillReadiness: number;
    projectReadiness: number;
    assessmentReadiness: number;
  };
  skills?: string[];
}

export function ReadinessProgressCard({ readiness, skills = [] }: ReadinessProgressCardProps) {
  const rows = [
    { label: "Overall Readiness", value: readiness.overallReadiness, color: "bg-orange-500" },
    { label: "Technical Skills", value: readiness.skillReadiness, color: "bg-emerald-500" },
    { label: "Domain & Projects", value: readiness.projectReadiness, color: "bg-blue-500" },
    { label: "Verified Assessments", value: readiness.assessmentReadiness, color: "bg-violet-500" },
  ];

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <TrendingUpIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Readiness Breakdown</h3>
          </div>
          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {readiness.overallReadiness}% Ready
          </span>
        </div>

        <div className="mt-4 space-y-3.5">
          {rows.map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-semibold text-foreground tabular-nums">{item.value}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-500", item.color)}
                  style={{ width: `${Math.max(4, Math.min(100, item.value))}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {skills.length > 0 && (
          <div className="mt-5 pt-4 border-t border-border/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                <SparklesIcon className="size-3 text-orange-500" />
                Top Verified Skills
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {skills.length} total
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {skills.slice(0, 6).map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-foreground"
                >
                  {skill}
                </span>
              ))}
              {skills.length > 6 && (
                <span className="rounded-lg border border-border bg-muted/40 px-2 py-0.5 text-[11px] text-muted-foreground">
                  +{skills.length - 6} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-4 pt-3 border-t border-border/50 text-xs">
        <Link
          href={ROUTES.student.skillGap}
          className="font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Analyze Skill Gaps</span>
          <ArrowRightIcon className="size-3.5" />
        </Link>
        <Link
          href={ROUTES.student.careerRoadmap}
          className="font-medium text-indigo-500 hover:underline inline-flex items-center gap-1"
        >
          <span>View Career Roadmap</span>
          <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
    </Card>
  );
}
