"use client";

import {
  BriefcaseIcon,
  ClipboardListIcon,
  FlaskConicalIcon,
  SparklesIcon,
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
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SparklineStatCard
        title="Applications"
        value={stats.applicationsCount}
        trendText={`${stats.shortlistedCount} shortlisted`}
        href={ROUTES.student.applications}
        icon={ClipboardListIcon}
        iconContainerClass="bg-orange-500/10 text-orange-500 border-orange-500/20"
        strokeClass="stroke-orange-400"
        sparklinePath="M 0 25 Q 25 15, 50 20 T 100 5"
      />
      <SparklineStatCard
        title="Recommendations"
        value={stats.recommendationsCount}
        trendText="Matched"
        href={ROUTES.student.recommendations}
        icon={SparklesIcon}
        iconContainerClass="bg-amber-500/10 text-amber-500 border-amber-500/20"
        strokeClass="stroke-amber-400"
        sparklinePath="M 0 28 Q 30 22, 60 12 T 100 4"
      />
      <SparklineStatCard
        title="Top Match Score"
        value={`${stats.topMatchScore}%`}
        trendText={`${stats.allocationsCount} allocated`}
        href={ROUTES.student.allocations}
        icon={BriefcaseIcon}
        iconContainerClass="bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
        strokeClass="stroke-emerald-400"
        sparklinePath="M 0 26 Q 30 18, 60 10 T 100 4"
      />
      <SparklineStatCard
        title="Readiness Score"
        value={`${stats.currentReadiness}%`}
        trendText={`${stats.assessmentsPassed} passed`}
        href={ROUTES.student.readiness}
        icon={FlaskConicalIcon}
        iconContainerClass="bg-blue-500/10 text-blue-400 border-blue-500/20"
        strokeClass="stroke-blue-400"
        sparklinePath="M 0 28 Q 35 20, 70 12 T 100 8"
      />
    </div>
  );
}
