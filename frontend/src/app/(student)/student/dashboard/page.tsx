"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CheckCircle2Icon, XCircleIcon, ArrowRightIcon } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ROUTES } from "@/lib/constants";
import { useNotifications } from "@/hooks/useNotifications";
import { useStudent } from "@/hooks/useStudent";
import { AiAnalysisToolsCard } from "@/features/student/dashboard/AiAnalysisToolsCard";
import { ApplicationStatusCard } from "@/features/student/dashboard/ApplicationStatusCard";
import { CurrentAllocationCard } from "@/features/student/dashboard/CurrentAllocationCard";
import { DashboardNotificationsCard } from "@/features/student/dashboard/DashboardNotificationsCard";
import { ProfileCompletionCard } from "@/features/student/dashboard/ProfileCompletionCard";
import { ReadinessProgressCard } from "@/features/student/dashboard/ReadinessProgressCard";
import { RecentApplicationsCard } from "@/features/student/dashboard/RecentApplicationsCard";
import { StudentAnalyticsCharts } from "@/features/student/dashboard/StudentAnalyticsCharts";
import { StudentDashboardHero } from "@/features/student/dashboard/StudentDashboardHero";
import { StudentMetricsOverview } from "@/features/student/dashboard/StudentMetricsOverview";
import { TopRecommendationsSection } from "@/features/student/dashboard/TopRecommendationsSection";

export default function StudentDashboardPage() {
  const {
    student,
    stats,
    applications,
    recommendations,
    activeAllocation,
    assessmentResults,
    suitabilityResults,
    readinessProfiles,
  } = useStudent();
  const { notifications } = useNotifications();

  const readiness = readinessProfiles[0]?.breakdown || {
    skillReadiness: 78,
    assessmentReadiness: 75,
    projectReadiness: 70,
    overallReadiness: 72,
  };

  const statusCounts = useMemo(() => {
    const allocated = applications.filter((a) => a.status === "Allocated").length;
    const shortlisted = applications.filter((a) => a.status === "Shortlisted").length;
    const inReview = applications.filter((a) =>
      ["Applied", "Under Review", "Screening", "Waitlisted"].includes(a.status)
    ).length;
    const rejected = applications.filter((a) => a.status === "Rejected").length;
    return {
      allocated,
      shortlisted,
      inReview,
      rejected,
      total: allocated + shortlisted + inReview + rejected,
    };
  }, [applications]);

  const avgAssessmentScore = useMemo(() => {
    if (assessmentResults.length === 0) return 0;
    return Math.round(
      assessmentResults.reduce((acc, item) => acc + item.percentage, 0) /
        assessmentResults.length
    );
  }, [assessmentResults]);

  const latestDecision = useMemo(
    () =>
      applications.find((a) => ["Allocated", "Shortlisted", "Rejected"].includes(a.status)) ?? null,
    [applications]
  );

  if (!student) {
    return (
      <EmptyState
        title="Loading student profile..."
        description="Please wait while your dashboard initializes."
      />
    );
  }

  const profileSteps = [
    { label: "Basic Details", completed: Boolean(student.fullName) },
    { label: "Academic Details", completed: Boolean(student.degree && student.university) },
    {
      label: "Resume Upload",
      completed: Boolean(
        student.resumeKey || student.resumeUrl || student.profileCompletion >= 70
      ),
    },
    { label: "Skills & Projects", completed: (student.skills?.length ?? 0) > 2 },
    { label: "Preferences", completed: (student.preferredLocations?.length ?? 0) > 0 },
  ];

  return (
    <div className="space-y-5 pb-10">
      {/* Executive Header */}
      <StudentDashboardHero student={student} />

      {/* Company Decision Update Banner */}
      {latestDecision && (
        <div
          className={
            latestDecision.status === "Rejected"
              ? "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 shadow-xs"
              : "flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 shadow-xs"
          }
        >
          <div className="flex items-start gap-3 min-w-0">
            {latestDecision.status === "Rejected" ? (
              <XCircleIcon className="size-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2Icon className="size-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  {latestDecision.companyName}{" "}
                  {latestDecision.status === "Allocated"
                    ? "approved your application"
                    : latestDecision.status === "Shortlisted"
                    ? "shortlisted your application"
                    : "updated your application"}{" "}
                  for {latestDecision.internshipTitle}
                </p>
                <StatusBadge status={latestDecision.status} />
              </div>
              {latestDecision.notes && (
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Company remark:</strong>{" "}
                  {latestDecision.notes}
                </p>
              )}
            </div>
          </div>

          <Link
            href={
              latestDecision.status === "Allocated"
                ? ROUTES.student.allocations
                : `${ROUTES.student.applications}/${latestDecision.id}`
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors shrink-0"
          >
            <span>
              {latestDecision.status === "Allocated" ? "View Allocation" : "View Details"}
            </span>
            <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>
      )}

      {/* Top KPI Cards */}
      <StudentMetricsOverview
        stats={stats}
        avgAssessmentScore={avgAssessmentScore}
        totalAssessments={assessmentResults.length}
        profileCompletion={student.profileCompletion}
        cgpa={student.cgpa}
      />

      {/* Interactive Analytics Graphs: Match BarChart, Competency RadarChart, Assessment AreaChart */}
      <StudentAnalyticsCharts
        recommendations={recommendations}
        assessmentResults={assessmentResults}
        suitabilityResults={suitabilityResults}
        readiness={readiness}
        profileCompletion={student.profileCompletion}
      />

      {/* Allocation, Application Pipeline Donut, and Profile Completion */}
      <div className="grid gap-5 lg:grid-cols-3">
        <CurrentAllocationCard activeAllocation={activeAllocation} />
        <ApplicationStatusCard statusCounts={statusCounts} />
        <ProfileCompletionCard
          profileCompletion={student.profileCompletion}
          steps={profileSteps}
        />
      </div>

      {/* Recent Applications & Activity Alerts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentApplicationsCard applications={applications} />
        </div>
        <div className="lg:col-span-1">
          <DashboardNotificationsCard notifications={notifications} />
        </div>
      </div>

      {/* Recommended Internships */}
      <TopRecommendationsSection recommendations={recommendations} />

      {/* Readiness Dimensions & AI Career Tools */}
      <div className="grid gap-5 lg:grid-cols-2">
        <ReadinessProgressCard readiness={readiness} skills={student.skills} />
        <AiAnalysisToolsCard />
      </div>
    </div>
  );
}
