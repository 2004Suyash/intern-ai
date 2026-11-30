"use client";

import { AwardIcon, BriefcaseIcon, ClipboardListIcon, UsersIcon } from "lucide-react";
import { SparklineStatCard } from "@/components/common/SparklineStatCard";
import { ROUTES } from "@/lib/constants";

interface CompanyStats {
  activeInternships: number;
  totalApplications: number;
  shortlistedCount: number;
  allocatedCount: number;
}

export function CompanyMetricsGrid({ stats }: { stats: CompanyStats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SparklineStatCard
        title="Active Internships"
        value={stats.activeInternships}
        trendText="↑ +12%"
        href={ROUTES.company.internships}
        icon={BriefcaseIcon}
        iconContainerClass="bg-primary/15 text-primary border-primary/25 shadow-[0_0_12px_var(--theme-glow)]"
        strokeClass="stroke-orange-400"
        sparklinePath="M 0 25 Q 30 15, 60 18 T 100 6"
      />
      <SparklineStatCard
        title="Total Applications"
        value={stats.totalApplications}
        trendText="↑ +45%"
        href={ROUTES.company.applications}
        icon={ClipboardListIcon}
        iconContainerClass="bg-blue-500/15 text-blue-400 border-blue-500/25"
        strokeClass="stroke-blue-400"
        sparklinePath="M 0 28 Q 25 18, 55 10 T 100 4"
      />
      <SparklineStatCard
        title="Shortlisted Talent"
        value={stats.shortlistedCount}
        trendText="↑ +18%"
        href={ROUTES.company.candidates}
        icon={UsersIcon}
        iconContainerClass="bg-amber-500/15 text-amber-400 border-amber-500/25"
        strokeClass="stroke-amber-400"
        sparklinePath="M 0 22 Q 35 16, 70 12 T 100 8"
      />
      <SparklineStatCard
        title="Confirmed Allocations"
        value={stats.allocatedCount}
        trendText="↑ +28%"
        href={ROUTES.company.allocations}
        icon={AwardIcon}
        iconContainerClass="bg-purple-500/15 text-purple-400 border-purple-500/25"
        strokeClass="stroke-purple-400"
        sparklinePath="M 0 26 Q 30 18, 65 12 T 100 5"
      />
    </div>
  );
}
