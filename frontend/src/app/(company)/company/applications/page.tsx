"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CalendarIcon,
  FileTextIcon,
  GraduationCapIcon,
  MailIcon,
  MessageSquareTextIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { EmptyState } from "@/components/common/EmptyState";
import { LinkButton } from "@/components/ui/button";
import { useCompany } from "@/hooks/useCompany";
import { formatRelativeTime } from "@/lib/formatters";
import { buildFallbackApplicantDetails } from "@/services/applicationStore";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/types/application";

const TABS: { label: string; value: ApplicationStatus | "all" }[] = [
  { label: "All Applicants", value: "all" },
  { label: "Applied", value: "Applied" },
  { label: "Shortlisted", value: "Shortlisted" },
  { label: "Allocated", value: "Allocated" },
  { label: "Waitlisted", value: "Waitlisted" },
  { label: "Rejected", value: "Rejected" },
];

export default function CompanyApplicationsPage() {
  const { applications } = useCompany();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<ApplicationStatus | "all">("all");

  const filtered = applications.filter((a) => {
    const details = buildFallbackApplicantDetails(a);
    const matchTab = tab === "all" || a.status === tab;
    const q = search.toLowerCase();
    const matchSearch =
      !search ||
      a.studentName.toLowerCase().includes(q) ||
      a.internshipTitle.toLowerCase().includes(q) ||
      details.email.toLowerCase().includes(q) ||
      details.degreeName.toLowerCase().includes(q);
    return matchTab && matchSearch;
  });

  return (
    <div className="space-y-5 pb-10">
      <PageHeader
        title="Application Reviews"
        description={`Review candidate profiles, uploaded CVs, and issue approval or rejection remarks (${applications.length} total).`}
      />

      {/* Search & Filter Tabs */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-sm space-y-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by candidate name, email, degree, or internship role..."
          className="max-w-md w-full"
        />

        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => {
            const count =
              t.value === "all"
                ? applications.length
                : applications.filter((a) => a.status === t.value).length;
            const isActive = tab === t.value;

            return (
              <button
                key={t.value}
                type="button"
                onClick={() => setTab(t.value)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{t.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-card border border-border text-foreground"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            title="No applications found"
            description="No candidate applications match your current filter or search."
          />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => {
            const initials = app.studentName?.slice(0, 2).toUpperCase() || "ST";
            const details = buildFallbackApplicantDetails(app);

            return (
              <div
                key={app.id}
                className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-colors hover:border-orange-500/40"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground font-bold text-sm shrink-0">
                      {initials}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-sm sm:text-base font-bold text-foreground truncate">
                          {app.studentName}
                        </h3>
                        <StatusBadge status={app.status} />
                        <span className="rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-foreground">
                          {details.experienceType}
                        </span>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        Applied for <strong className="text-foreground">{app.internshipTitle}</strong>
                        <span className="mx-1.5">·</span>
                        <span className="inline-flex items-center gap-1">
                          <CalendarIcon className="size-3" />
                          {formatRelativeTime(app.appliedAt)}
                        </span>
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground pt-0.5">
                        {details.email && (
                          <span className="inline-flex items-center gap-1">
                            <MailIcon className="size-3 text-orange-500" />
                            {details.email}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <GraduationCapIcon className="size-3 text-orange-500" />
                          {details.degreeName} · {details.branch}
                          {details.cgpa > 0 ? ` (${details.cgpa} CGPA)` : ""}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BriefcaseIcon className="size-3 text-orange-500" />
                          {details.experienceType}
                        </span>
                        {details.cvFileName && (
                          <span className="inline-flex items-center gap-1 text-foreground font-medium">
                            <FileTextIcon className="size-3 text-emerald-600 dark:text-emerald-400" />
                            {details.cvFileName}
                          </span>
                        )}
                      </div>

                      {app.notes && (
                        <div className="mt-2 inline-flex items-start gap-1.5 rounded-lg border border-border/70 bg-muted/30 px-2.5 py-1.5 text-[11px] text-foreground">
                          <MessageSquareTextIcon className="size-3.5 text-orange-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>Remark:</strong> {app.notes}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-border/50">
                    <div className="flex items-center gap-2">
                      <ScoreCircle score={app.matchScore} size="sm" />
                      <div className="text-left">
                        <span className="text-[10px] text-muted-foreground block">AI Match</span>
                        <span className="text-xs font-bold text-foreground tabular-nums">
                          {app.matchScore}%
                        </span>
                      </div>
                    </div>

                    <LinkButton
                      href={`/company/applications/${app.id}`}
                      size="sm"
                      className="gap-1.5 rounded-xl font-semibold bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:brightness-110 shadow-xs"
                    >
                      <span>Review Candidate</span>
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
