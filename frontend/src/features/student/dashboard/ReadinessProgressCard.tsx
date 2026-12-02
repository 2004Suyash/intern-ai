"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ClipboardCheckIcon,
  CodeIcon,
  LayersIcon,
  TargetIcon,
  TrendingUpIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface ReadinessBreakdown {
  skillReadiness: number;
  assessmentReadiness: number;
  projectReadiness: number;
  overallReadiness: number;
}

export function ReadinessProgressCard({ readiness }: { readiness: ReadinessBreakdown }) {
  const metrics = [
    {
      label: "Overall Readiness",
      value: readiness.overallReadiness,
      icon: TargetIcon,
      textClass: "text-orange-500",
      barClass: "from-orange-500 to-amber-500",
    },
    {
      label: "Technical Skills",
      value: readiness.skillReadiness,
      icon: CodeIcon,
      textClass: "text-blue-400",
      barClass: "from-blue-500 to-cyan-500",
    },
    {
      label: "Domain Knowledge",
      value: readiness.projectReadiness,
      icon: LayersIcon,
      textClass: "text-emerald-400",
      barClass: "from-emerald-500 to-teal-500",
    },
    {
      label: "Assessments",
      value: readiness.assessmentReadiness,
      icon: ClipboardCheckIcon,
      textClass: "text-amber-400",
      barClass: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <Card className="rounded-2xl border border-border/80 bg-card/90 p-5 shadow-xs flex flex-col justify-between dark:border-white/[0.08] dark:bg-[#0d1220]">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <TrendingUpIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Readiness Breakdown</h3>
          </div>
          <Link
            href={ROUTES.student.readiness}
            className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-0.5"
          >
            <span>Open</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-3.5">
          {metrics.map(({ label, value, icon: Icon, textClass, barClass }) => (
            <div key={label}>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-foreground flex items-center gap-1.5">
                  <Icon className={`size-3.5 ${textClass}`} />
                  {label}
                </span>
                <span className="font-semibold text-foreground tabular-nums">{value}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-muted/60 overflow-hidden dark:bg-white/[0.06]">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${barClass}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/[0.08] text-center">
        <Link
          href={ROUTES.student.whatIf}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Run What-If Simulation</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
