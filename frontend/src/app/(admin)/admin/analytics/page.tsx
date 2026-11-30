"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { useAnalytics } from "@/hooks/useAnalytics";
import { AnalyticsDistributionCharts } from "@/features/admin/analytics/AnalyticsDistributionCharts";
import { AnalyticsHeroBanner } from "@/features/admin/analytics/AnalyticsHeroBanner";
import { AnalyticsSkillsAndStates } from "@/features/admin/analytics/AnalyticsSkillsAndStates";
import { AnalyticsStatCardsGrid } from "@/features/admin/analytics/AnalyticsStatCardsGrid";
import { AnalyticsTimeCharts } from "@/features/admin/analytics/AnalyticsTimeCharts";

export default function AdminAnalyticsPage() {
  const { stats } = useAdmin();
  const {
    summary,
    applicationsOverTime,
    allocationsOverTime,
    skillDemand,
    stateData,
    sectorData,
    allocationStatusData,
    applicationStatusData,
  } = useAnalytics();

  return (
    <div className="space-y-8 pb-12">
      <AnalyticsHeroBanner />
      <AnalyticsStatCardsGrid stats={stats} summary={summary} />
      <AnalyticsTimeCharts
        applicationsOverTime={applicationsOverTime}
        allocationsOverTime={allocationsOverTime}
      />
      <AnalyticsDistributionCharts
        applicationStatusData={applicationStatusData}
        allocationStatusData={allocationStatusData}
        sectorData={sectorData}
      />
      <AnalyticsSkillsAndStates
        skillDemand={skillDemand}
        stateData={stateData}
        summary={summary}
      />
    </div>
  );
}
