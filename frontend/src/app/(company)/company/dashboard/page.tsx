"use client";

import { useMemo } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { useCompany } from "@/hooks/useCompany";
import { ActiveListingsCard } from "@/features/company/dashboard/ActiveListingsCard";
import { AllocatedCandidatesCard } from "@/features/company/dashboard/AllocatedCandidatesCard";
import { CompanyDashboardHero } from "@/features/company/dashboard/CompanyDashboardHero";
import { CompanyMetricsGrid } from "@/features/company/dashboard/CompanyMetricsGrid";
import { CorporateStatusCard } from "@/features/company/dashboard/CorporateStatusCard";
import { RecentCandidateInflowCard } from "@/features/company/dashboard/RecentCandidateInflowCard";
import { TalentFunnelCard } from "@/features/company/dashboard/TalentFunnelCard";

export default function CompanyDashboardPage() {
  const { company, stats, internships, applications, allocations } = useCompany();

  const pipeline = useMemo(() => {
    const applied = applications.filter((a) => a.status === "Applied").length;
    const shortlisted = applications.filter((a) => a.status === "Shortlisted").length;
    const allocated =
      applications.filter((a) => a.status === "Allocated").length || allocations.length;
    const total = applied + shortlisted + allocated;
    return { applied, shortlisted, allocated, total };
  }, [applications, allocations]);

  if (!company) {
    return (
      <EmptyState
        title="Company profile not found"
        description="Please complete your corporate profile."
      />
    );
  }

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      <CompanyDashboardHero company={company} />
      <CompanyMetricsGrid stats={stats} />

      <div className="grid gap-6 lg:grid-cols-3">
        <ActiveListingsCard internships={internships} />
        <TalentFunnelCard pipeline={pipeline} />
        <CorporateStatusCard company={company} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentCandidateInflowCard applications={applications} />
        <AllocatedCandidatesCard allocations={allocations} />
      </div>
    </div>
  );
}
