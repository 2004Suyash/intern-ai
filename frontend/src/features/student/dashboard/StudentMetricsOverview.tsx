"use client";

import {
  AwardIcon,
  BriefcaseIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FlaskConicalIcon,
  SparklesIcon,
  TargetIcon,
} from "lucide-react";
import { SparklineStatCard } from "@/components/common/SparklineStatCard";
import { ROUTES } from "@/lib/constants";

interface StudentStats {
  applicationsCount: number;
  recommendationsCount: number;
  shortlistedCount: number;
  allocationsCount: number;
  topMatchScore: number;
  topSuitability: number;
  currentReadiness: number;
  assessmentsPassed: number;
}

export function StudentMetricsOverview({ stats }: { stats: StudentStats }) {
  return (
    <>
      <div>
        <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Internship Activity Overview
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SparklineStatCard
            title="Applications"
            value={stats.applicationsCount}
            trendText="↑ +33%"
            href={ROUTES.student.applications}
            icon={ClipboardListIcon}
            iconContainerClass="bg-purple-500/15 text-purple-400 border-purple-500/25"
            strokeClass="stroke-purple-400"
            sparklinePath="M 0 25 Q 25 15, 50 20 T 100 5"
          />
          <SparklineStatCard
            title="Recommendations"
            value={stats.recommendationsCount}
            trendText="↑ +25%"
            href={ROUTES.student.recommendations}
            icon={SparklesIcon}
            iconContainerClass="bg-blue-500/15 text-blue-400 border-blue-500/25"
            strokeClass="stroke-blue-400"
            sparklinePath="M 0 28 Q 30 22, 60 12 T 100 4"
          />
          <SparklineStatCard
            title="Shortlisted"
            value={stats.shortlistedCount}
            trendText="— Stable"
            trendPositive={false}
            href={ROUTES.student.applications}
            icon={BriefcaseIcon}
            iconContainerClass="bg-amber-500/15 text-amber-400 border-amber-500/25"
            strokeClass="stroke-amber-400"
            sparklinePath="M 0 18 Q 35 18, 70 18 T 100 18"
          />
          <SparklineStatCard
            title="Allocated"
            value={stats.allocationsCount}
            trendText="↑ Confirmed"
            href={ROUTES.student.allocations}
            icon={AwardIcon}
            iconContainerClass="bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
            strokeClass="stroke-emerald-400"
            sparklinePath="M 0 30 Q 35 25, 65 10 T 100 2"
          />
        </div>
      </div>

      <div>
        <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
          AI Evaluation &amp; Twin Scores
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SparklineStatCard
            title="Top Match Score"
            value={`${stats.topMatchScore}%`}
            trendText="↑ Increasing"
            href={ROUTES.student.recommendations}
            icon={SparklesIcon}
            iconContainerClass="bg-primary/15 text-primary border-primary/25 shadow-[0_0_12px_var(--theme-glow)]"
            strokeClass="stroke-orange-400"
            sparklinePath="M 0 26 Q 30 18, 60 10 T 100 4"
          />
          <SparklineStatCard
            title="Job Suitability"
            value={`${stats.topSuitability}%`}
            trendText="↑ Increasing"
            href={ROUTES.student.suitability}
            icon={TargetIcon}
            iconContainerClass="bg-cyan-500/15 text-cyan-400 border-cyan-500/25"
            strokeClass="stroke-cyan-400"
            sparklinePath="M 0 24 Q 30 14, 60 12 T 100 6"
          />
          <SparklineStatCard
            title="Readiness Twin"
            value={`${stats.currentReadiness}%`}
            trendText="↑ Increasing"
            href={ROUTES.student.readiness}
            icon={FlaskConicalIcon}
            iconContainerClass="bg-indigo-500/15 text-indigo-400 border-indigo-500/25"
            strokeClass="stroke-indigo-400"
            sparklinePath="M 0 28 Q 35 20, 70 12 T 100 8"
          />
          <SparklineStatCard
            title="Assessments Passed"
            value={stats.assessmentsPassed}
            trendText="↑ Increasing"
            href={ROUTES.student.assessments}
            icon={ClipboardCheckIcon}
            iconContainerClass="bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
            strokeClass="stroke-emerald-400"
            sparklinePath="M 0 20 Q 35 15, 70 10 T 100 5"
          />
        </div>
      </div>
    </>
  );
}
