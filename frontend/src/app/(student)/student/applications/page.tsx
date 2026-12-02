"use client";

import {
  ArrowRightIcon,
  Building2Icon,
  CalendarIcon,
  ClockIcon,
  FileTextIcon,
  MessageSquareTextIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { LinkButton } from "@/components/ui/button";
import { useApplications } from "@/hooks/useApplications";
import { ROUTES } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/formatters";
import { buildFallbackApplicantDetails } from "@/services/applicationStore";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/types/application";

const TABS: { label: string; value: ApplicationStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Applied", value: "Applied" },
  { label: "Shortlisted", value: "Shortlisted" },
  { label: "Allocated", value: "Allocated" },
  { label: "Rejected", value: "Rejected" },
  { label: "Waitlisted", value: "Waitlisted" },
  { label: "Withdrawn", value: "Withdrawn" },
];

export default function ApplicationsPage() {
  const { applications, statusFilter, setStatusFilter, counts } = useApplications();

  return (
    <div className="space-y-6 pb-10">
      <PageHeader title="Applications">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
            {counts.all} submitted
          </span>
          {(counts.Allocated ?? 0) > 0 && (
            <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {counts.Allocated} allocated
            </span>
          )}
        </div>
      </PageHeader>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-border/80 bg-card p-2 shadow-sm">
        {TABS.map((tab) => {
          const count = tab.value === "all" ? counts.all : counts[tab.value] ?? 0;
          const isActive = statusFilter === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusFilter(tab.value)}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <span>{tab.label}</span>
              {count > 0 && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
                    isActive ? "bg-white/20 text-white" : "bg-muted text-foreground"
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Applications List */}
      {applications.length === 0 ? (
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            title={
              statusFilter === "all"
                ? "No applications yet"
                : `No ${statusFilter.toLowerCase()} applications`
            }
            description={
              statusFilter === "all"
                ? "Explore open internships and submit an application to track its progress here."
                : `You don't have any applications with status "${statusFilter}".`
            }
          >
            {statusFilter === "all" && (
              <LinkButton
                href={ROUTES.student.internships}
                size="sm"
                className="gap-1.5 rounded-xl font-semibold bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:brightness-110"
              >
                <span>Browse Internships</span>
                <ArrowRightIcon className="size-3.5" />
              </LinkButton>
            )}
          </EmptyState>
        </div>
      ) : (
        <div className="space-y-3.5">
          {applications.map((app) => {
            const initial = app.companyName?.slice(0, 2).toUpperCase() || "IN";
            const details = buildFallbackApplicantDetails(app);

            return (
              <div
                key={app.id}
                className="group rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-colors hover:border-orange-500/40"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  {/* Role Details */}
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground text-xs font-bold">
                      {initial}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-sm font-semibold text-foreground group-hover:text-orange-500 transition-colors">
                          {app.internshipTitle}
                        </h3>
                        <StatusBadge status={app.status} />
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1 font-medium text-foreground/85">
                          <Building2Icon className="size-3.5 shrink-0 text-orange-500" />
                          {app.companyName}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="size-3.5 shrink-0" />
                          Applied {formatRelativeTime(app.appliedAt)}
                        </span>
                        {app.updatedAt !== app.appliedAt && (
                          <>
                            <span>·</span>
                            <span className="flex items-center gap-1">
                              <ClockIcon className="size-3.5 shrink-0" />
                              Updated {formatRelativeTime(app.updatedAt)}
                            </span>
                          </>
                        )}
                        {details.cvFileName && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1 text-foreground/80">
                              <FileTextIcon className="size-3.5 shrink-0 text-orange-500" />
                              {details.cvFileName}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Company Remark / Note */}
                      {app.notes && (
                        <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-border/70 bg-muted/30 px-3 py-2 text-xs text-foreground">
                          <MessageSquareTextIcon className="size-3.5 text-orange-500 shrink-0 mt-0.5" />
                          <p className="line-clamp-2">
                            <span className="font-semibold">Company Remark:</span> {app.notes}
                          </p>
                        </div>
                      )}

                      {/* Pipeline Stepper */}
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold text-[9px]">
                            ✓
                          </span>
                          <span>Submitted</span>
                        </div>
                        <div className="h-px w-5 bg-border" />
                        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <span
                            className={cn(
                              "flex size-4 items-center justify-center rounded-full font-semibold text-[9px]",
                              app.status === "Shortlisted" || app.status === "Allocated"
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {app.status === "Shortlisted" || app.status === "Allocated" ? "✓" : "2"}
                          </span>
                          <span>Review</span>
                        </div>
                        <div className="h-px w-5 bg-border" />
                        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <span
                            className={cn(
                              "flex size-4 items-center justify-center rounded-full font-semibold text-[9px]",
                              app.status === "Allocated"
                                ? "bg-emerald-500 text-white"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {app.status === "Allocated" ? "✓" : "3"}
                          </span>
                          <span>Decision</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Score & Action */}
                  <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-3 sm:justify-end sm:border-t-0 sm:pt-0 shrink-0">
                    <div className="flex items-center gap-2">
                      <ScoreCircle score={app.matchScore} size="sm" />
                      <div className="hidden text-left sm:block">
                        <span className="block text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          Match
                        </span>
                        <span className="text-xs font-semibold text-foreground">
                          {app.matchScore >= 85
                            ? "Excellent"
                            : app.matchScore >= 70
                            ? "Good"
                            : "Moderate"}
                        </span>
                      </div>
                    </div>

                    <LinkButton
                      href={`/student/applications/${app.id}`}
                      size="sm"
                      className="gap-1.5 rounded-xl font-semibold bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:brightness-110 shadow-xs"
                    >
                      <span>View Details</span>
                      <ArrowRightIcon className="size-3.5" />
                    </LinkButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
