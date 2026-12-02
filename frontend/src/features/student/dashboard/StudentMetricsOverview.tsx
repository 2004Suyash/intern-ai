"use client";

import Link from "next/link";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  ClipboardCheckIcon,
  TrendingUpIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface StudentMetricsOverviewProps {
  stats: {
    applicationsCount: number;
    recommendationsCount: number;
    shortlistedCount: number;
    allocationsCount: number;
    topMatchScore: number;
    topSuitability: number;
    currentReadiness: number;
    assessmentsPassed: number;
  };
  avgAssessmentScore: number;
  totalAssessments: number;
  profileCompletion: number;
  cgpa: number;
}

export function StudentMetricsOverview({
  stats,
  avgAssessmentScore,
  totalAssessments,
  profileCompletion,
  cgpa,
}: StudentMetricsOverviewProps) {
  const cards = [
    {
      label: "Applications",
      value: `${stats.applicationsCount}`,
      sublabel: `${stats.shortlistedCount} shortlisted · ${stats.allocationsCount} allocated`,
      badge: `${stats.recommendationsCount} matches`,
      badgeColor: "text-orange-600 bg-orange-500/10 border-orange-500/20 dark:text-orange-400",
      progress: Math.min(100, stats.applicationsCount * 20),
      barColor: "bg-orange-500",
      icon: BriefcaseIcon,
      iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      href: ROUTES.student.applications,
    },
    {
      label: "Role Suitability",
      value: `${stats.topSuitability}%`,
      sublabel: `Peak AI match: ${stats.topMatchScore}%`,
      badge:
        stats.topSuitability === 0
          ? "No data"
          : stats.topSuitability >= 80
          ? "Strong fit"
          : stats.topSuitability >= 60
          ? "Competitive"
          : "Building",
      badgeColor:
        stats.topSuitability === 0
          ? "text-muted-foreground bg-muted/60 border-border"
          : "text-emerald-600 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-400",
      progress: stats.topSuitability,
      barColor: "bg-emerald-500",
      icon: TrendingUpIcon,
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      href: ROUTES.student.suitability,
    },
    {
      label: "Assessment Avg",
      value: `${avgAssessmentScore}%`,
      sublabel: `${stats.assessmentsPassed} of ${totalAssessments} assessments passed`,
      badge: `${stats.assessmentsPassed} passed`,
      badgeColor: "text-blue-600 bg-blue-500/10 border-blue-500/20 dark:text-blue-400",
      progress: avgAssessmentScore,
      barColor: "bg-blue-500",
      icon: ClipboardCheckIcon,
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      href: ROUTES.student.assessments,
    },
    {
      label: "Career Readiness",
      value: `${stats.currentReadiness}%`,
      sublabel: `Profile ${profileCompletion}% · CGPA ${cgpa ? cgpa.toFixed(1) : "—"}`,
      badge:
        stats.currentReadiness >= 75
          ? "Interview ready"
          : stats.currentReadiness >= 30
          ? "Growing"
          : "Starter",
      badgeColor:
        stats.currentReadiness >= 30
          ? "text-violet-600 bg-violet-500/10 border-violet-500/20 dark:text-violet-400"
          : "text-muted-foreground bg-muted/60 border-border",
      progress: stats.currentReadiness,
      barColor: "bg-violet-500",
      icon: AwardIcon,
      iconBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
      href: ROUTES.student.careerRoadmap,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.label}
            href={card.href}
            className="group rounded-2xl border border-border/80 bg-card p-4 shadow-sm transition-all hover:border-orange-500/40 hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  className={cn(
                    "size-9 rounded-xl flex items-center justify-center shrink-0",
                    card.iconBg
                  )}
                >
                  <Icon className="size-4.5" />
                </div>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium shrink-0",
                    card.badgeColor
                  )}
                >
                  {card.badge}
                </span>
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                  <p className="mt-0.5 text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {card.value}
                  </p>
                </div>
                <ArrowUpRightIcon className="size-4 text-muted-foreground/40 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-500" />
              </div>

              <p className="mt-1.5 text-[11px] text-muted-foreground truncate">{card.sublabel}</p>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all duration-500", card.barColor)}
                style={{ width: `${Math.max(4, Math.min(100, card.progress))}%` }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
