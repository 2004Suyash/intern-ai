"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  Building2Icon,
  CalendarIcon,
  CheckCircle2Icon,
  ClockIcon,
  MapPinIcon,
  SendIcon,
  UsersIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { LinkButton } from "@/components/ui/button";
import { useInternship } from "@/hooks/useInternships";
import { useStudent } from "@/hooks/useStudent";
import { formatDate, formatStipendRange } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import {
  APPLICATIONS_CHANGED_EVENT,
  hasStudentAppliedToInternship,
} from "@/services/applicationStore";
import type { Application } from "@/types/application";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function InternshipDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const internship = useInternship(id);
  const { student } = useStudent();

  const [submittedApp, setSubmittedApp] = useState<Application | null>(() =>
    hasStudentAppliedToInternship(id, student?.id, student?.email)
  );

  useEffect(() => {
    const sync = () => {
      setSubmittedApp(hasStudentAppliedToInternship(id, student?.id, student?.email));
    };
    sync();
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, sync);
  }, [id, student?.id, student?.email]);

  if (!internship) {
    return (
      <div className="space-y-4">
        <Link
          href={ROUTES.student.internships}
          className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to Internships</span>
        </Link>
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            title="Internship not found"
            description="This opportunity may have been closed or removed."
          />
        </div>
      </div>
    );
  }

  const initial = internship.companyName?.slice(0, 2).toUpperCase() || "IN";

  return (
    <div className="space-y-5 pb-10">
      {/* Top Back Navigation */}
      <div>
        <Link
          href={ROUTES.student.internships}
          className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-border transition-colors shadow-2xs"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to Internships</span>
        </Link>
      </div>

      {/* Clean Header Card */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            <div className="flex size-13 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground font-bold text-base shrink-0">
              {initial}
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  {internship.title}
                </h1>
                <StatusBadge status={internship.status} />
                <span className="inline-flex items-center rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {internship.workMode}
                </span>
              </div>

              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                  <Building2Icon className="size-4 text-orange-500 shrink-0" />
                  {internship.companyName}
                </span>
                <span className="text-muted-foreground/40">·</span>
                <span>{internship.sector}</span>
                <span className="text-muted-foreground/40">·</span>
                <span>
                  {internship.city}, {internship.state}
                </span>
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-left md:text-right">
              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 block">
                Monthly Stipend
              </span>
              <span className="text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {formatStipendRange(internship.stipendMin, internship.stipendMax)} / mo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Left Column: Specifications, Overview & Skills */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-foreground mb-3.5">Key Details</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    icon: MapPinIcon,
                    label: "Location",
                    value: `${internship.city}, ${internship.state}`,
                  },
                  {
                    icon: ClockIcon,
                    label: "Duration",
                    value: internship.duration,
                  },
                  {
                    icon: UsersIcon,
                    label: "Availability",
                    value: `${internship.availableSeats} of ${internship.seats} seats open`,
                  },
                  {
                    icon: CalendarIcon,
                    label: "Term Dates",
                    value: `${formatDate(internship.startDate)} – ${formatDate(internship.endDate)}`,
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5"
                  >
                    <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card text-orange-500 shrink-0">
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-medium text-muted-foreground block">
                        {label}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-foreground truncate block">
                        {value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border/60 pt-5 space-y-2">
              <h2 className="text-sm font-semibold text-foreground">Role Overview</h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {internship.description}
              </p>
            </div>

            <div className="border-t border-border/60 pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-foreground">Required Skills</h2>
                <span className="text-[11px] text-muted-foreground tabular-nums">
                  {internship.requiredSkills.length} skills
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {internship.requiredSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border bg-muted/40 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Apply, Eligibility & Stats */}
        <div className="space-y-5">
          {/* Apply Card */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Apply for this Internship</h2>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Complete the application form with your education details, experience, and CV for {internship.companyName}.
              </p>
            </div>

            {submittedApp ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2Icon className="size-4 shrink-0" />
                      Application Submitted
                    </span>
                    <StatusBadge status={submittedApp.status} />
                  </div>
                  {submittedApp.notes && (
                    <p className="text-[11px] text-foreground/85 pt-1 border-t border-emerald-500/20">
                      <strong>Company Note:</strong> {submittedApp.notes}
                    </p>
                  )}
                </div>

                <Link
                  href={`${ROUTES.student.applications}/${submittedApp.id}`}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-muted/40 px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  Track Application Status
                </Link>
              </div>
            ) : (
              <LinkButton
                href={`${ROUTES.student.internships}/${internship.id}/apply`}
                className="w-full gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-xs sm:text-sm h-10 hover:brightness-110 transition-all shadow-xs"
              >
                <SendIcon className="size-4" />
                <span>Apply Now</span>
              </LinkButton>
            )}
          </div>

          {/* Eligibility Card */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-foreground border-b border-border/60 pb-3">
              Eligibility Criteria
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Qualification</span>
                <span className="font-semibold text-foreground">{internship.qualification}</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Minimum CGPA</span>
                <span className="font-semibold text-foreground tabular-nums">
                  {internship.minimumCGPA} / 10.0
                </span>
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-muted-foreground block">Eligible Disciplines</span>
                <div className="flex flex-wrap gap-1.5">
                  {internship.eligibleBranches.map((branch) => (
                    <span
                      key={branch}
                      className="rounded-lg border border-border bg-muted/30 px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {branch}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Applicant Volume */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-2.5 text-xs">
            <h2 className="text-sm font-semibold text-foreground border-b border-border/60 pb-2.5 mb-3">
              Application Summary
            </h2>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Total Applicants</span>
              <strong className="text-foreground tabular-nums">
                {internship.totalApplications + (submittedApp ? 1 : 0)} candidates
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Shortlisted</span>
              <strong className="text-emerald-700 dark:text-emerald-400 tabular-nums">
                {internship.shortlistedCount} candidates
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Sector</span>
              <strong className="text-foreground">{internship.sector}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
