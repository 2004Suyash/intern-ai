"use client";

import { useMemo } from "react";
import { EmptyState } from "@/components/common/EmptyState";
import { useNotifications } from "@/hooks/useNotifications";
import { useStudent } from "@/hooks/useStudent";
import { AiAnalysisToolsCard } from "@/features/student/dashboard/AiAnalysisToolsCard";
import { ApplicationStatusCard } from "@/features/student/dashboard/ApplicationStatusCard";
import { CurrentAllocationCard } from "@/features/student/dashboard/CurrentAllocationCard";
import { DashboardNotificationsCard } from "@/features/student/dashboard/DashboardNotificationsCard";
import { ProfileCompletionCard } from "@/features/student/dashboard/ProfileCompletionCard";
import { ReadinessProgressCard } from "@/features/student/dashboard/ReadinessProgressCard";
import { RecentApplicationsCard } from "@/features/student/dashboard/RecentApplicationsCard";
import { StudentDashboardHero } from "@/features/student/dashboard/StudentDashboardHero";
import { StudentMetricsOverview } from "@/features/student/dashboard/StudentMetricsOverview";
import { TopMatchSpotlightCard } from "@/features/student/dashboard/TopMatchSpotlightCard";
import { TopRecommendationsSection } from "@/features/student/dashboard/TopRecommendationsSection";

export default function StudentDashboardPage() {
  const { student, stats, applications, recommendations, activeAllocation, readinessProfiles } =
    useStudent();
  const { notifications } = useNotifications();

  const readiness = readinessProfiles[0]?.breakdown || {
    skillReadiness: 78,
    assessmentReadiness: 75,
    projectReadiness: 70,
    overallReadiness: 72,
  };

  const statusCounts = useMemo(() => {
    const allocated = applications.filter((a) => a.status === "Allocated").length || 1;
    const shortlisted = applications.filter((a) => a.status === "Shortlisted").length || 1;
    const inReview =
      applications.filter((a) => ["Applied", "Under Review", "Screening"].includes(a.status)).length ||
      2;
    const rejected = applications.filter((a) => a.status === "Rejected").length || 0;
    const total = allocated + shortlisted + inReview + rejected;
    return { allocated, shortlisted, inReview, rejected, total: total || 4 };
  }, [applications]);

  if (!student) {
    return (
      <EmptyState
        title="Profile not found"
        description="Please complete your profile setup."
      />
    );
  }

  const profileSteps = [
    { label: "Basic Details", completed: true },
    { label: "Academic Details", completed: true },
    { label: "Resume Upload", completed: true },
    { label: "Skills & Projects", completed: (student.skills?.length ?? 0) > 2 },
    { label: "Preferences", completed: (student.preferredLocations?.length ?? 0) > 0 },
  ];

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      <StudentDashboardHero fullName={student.fullName} />
      <StudentMetricsOverview stats={stats} />

      <div className="grid gap-6 lg:grid-cols-3">
        <CurrentAllocationCard activeAllocation={activeAllocation} />
        <ApplicationStatusCard statusCounts={statusCounts} />
        <ProfileCompletionCard
          profileCompletion={student.profileCompletion}
          steps={profileSteps}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentApplicationsCard applications={applications} />
        </div>
        <div className="lg:col-span-1">
          <TopMatchSpotlightCard topMatchScore={stats.topMatchScore} />
        </div>
      </div>

      <TopRecommendationsSection recommendations={recommendations} />

      <div className="grid gap-6 lg:grid-cols-3">
        <ReadinessProgressCard readiness={readiness} />
        <AiAnalysisToolsCard />
        <DashboardNotificationsCard notifications={notifications} />
      </div>
    </div>
  );
}
