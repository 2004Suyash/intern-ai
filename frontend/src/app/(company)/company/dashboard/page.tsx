"use client";

import { useMemo } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { useCompany } from "@/hooks/useCompany";
import { ActiveListingsCard } from "@/features/company/dashboard/ActiveListingsCard";
import { AllocatedCandidatesCard } from "@/features/company/dashboard/AllocatedCandidatesCard";
import { CompanyDashboardHero } from "@/features/company/dashboard/CompanyDashboardHero";
import { CompanyMetricsGrid } from "@/features/company/dashboard/CompanyMetricsGrid";
import { CompanyRolePipelineChart } from "@/features/company/dashboard/CompanyRolePipelineChart";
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
    <div className="space-y-5 pb-12">
      <CompanyDashboardHero company={company} />
      <CompanyMetricsGrid stats={stats} />

      {/* Interactive Analytics Row */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CompanyRolePipelineChart internships={internships} applications={applications} />
        </div>
        <div className="lg:col-span-5">
          <TalentFunnelCard pipeline={pipeline} />
        </div>
      </div>

      {/* Candidate Activity & Allocations */}
      <div className="grid gap-5 lg:grid-cols-2">
        <RecentCandidateInflowCard applications={applications} />
        <AllocatedCandidatesCard allocations={allocations} />
      </div>

      {/* Listings & Organization Details */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ActiveListingsCard internships={internships} />
        <CorporateStatusCard company={company} />
      </div>
    </div>
  );
}
