"use client";

import { useAdmin } from "@/hooks/useAdmin";
import { useAnalytics } from "@/hooks/useAnalytics";
import { AdminDashboardCharts } from "@/features/admin/dashboard/AdminDashboardCharts";
import { AdminDashboardHero } from "@/features/admin/dashboard/AdminDashboardHero";
import { AdminMetricsGrid } from "@/features/admin/dashboard/AdminMetricsGrid";
import { AutonomousModulesCard } from "@/features/admin/dashboard/AutonomousModulesCard";
import { PendingCompaniesCard } from "@/features/admin/dashboard/PendingCompaniesCard";

export default function AdminDashboardPage() {
  const { stats, companies } = useAdmin();
  const { sectorDistribution, allocationStatusData } = useAnalytics();

  const pendingCompanies = companies.filter((c) => c.verificationStatus === "Pending");

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      <AdminDashboardHero />
      <AdminMetricsGrid stats={stats} />
      <AdminDashboardCharts
        sectorDistribution={sectorDistribution}
        allocationStatusData={allocationStatusData}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <PendingCompaniesCard pendingCompanies={pendingCompanies} />
        <AutonomousModulesCard />
      </div>
    </div>
  );
}
