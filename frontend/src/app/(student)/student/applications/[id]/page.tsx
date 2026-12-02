"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  Building2Icon,
  ExternalLinkIcon,
  FileTextIcon,
  GraduationCapIcon,
  MailIcon,
  MessageSquareTextIcon,
  PhoneIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ScoreBar, ScoreCircle } from "@/components/common/ScoreBar";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { formatDate, formatRelativeTime } from "@/lib/formatters";
import {
  APPLICATIONS_CHANGED_EVENT,
  buildFallbackApplicantDetails,
  getMergedApplicationById,
  normalizeBackendApplication,
  updateApplicationDecisionWorkflow,
} from "@/services/applicationStore";
import { studentApiService } from "@/services/api/studentApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import type { Application } from "@/types/application";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ApplicationDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [app, setApp] = useState<Application | null>(() => getMergedApplicationById(id));
  const [withdrawing, setWithdrawing] = useState(false);

  useEffect(() => {
    const sync = () => setApp(getMergedApplicationById(id));
    sync();
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, sync);

    (async () => {
      if (!/^[a-f\d]{24}$/i.test(id)) return;
      try {
        const token = await ensureBackendAccessToken();
        if (!token) return;
        const res = (await studentApiService.getApplicationById(id)) as {
          data?: Record<string, unknown>;
        };
        if (res?.data) {
          setApp(normalizeBackendApplication(res.data));
        }
      } catch {
        // Fallback to local store
      }
    })();

    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, sync);
  }, [id]);

  if (!app) {
    return (
      <div className="space-y-4">
        <Link
          href={ROUTES.student.applications}
          className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to Applications</span>
        </Link>
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState title="Application not found" />
        </div>
      </div>
    );
  }

  const initial = app.companyName?.slice(0, 2).toUpperCase() || "IN";
  const details = buildFallbackApplicantDetails(app);

  async function handleWithdraw() {
    if (!app || withdrawing) return;
    setWithdrawing(true);
    try {
      const updated = await updateApplicationDecisionWorkflow({
        applicationId: app.id,
        status: "Withdrawn",
        notes: app.notes,
      });
      if (updated) setApp(updated);
    } finally {
      setWithdrawing(false);
    }
  }

  return (
    <div className="space-y-5 pb-10">
      <div>
        <Link
          href={ROUTES.student.applications}
          className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors shadow-2xs"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to Applications</span>
        </Link>
      </div>

      {/* Header Card */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground font-bold text-sm shrink-0">
              {initial}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  {app.internshipTitle}
                </h1>
                <StatusBadge status={app.status} />
              </div>
              <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                <Building2Icon className="size-3.5 text-orange-500 shrink-0" />
                <span className="font-semibold text-foreground/90">{app.companyName}</span>
                <span>·</span>
                <span>Applied {formatDate(app.appliedAt)}</span>
                <span>·</span>
                <span>Updated {formatRelativeTime(app.updatedAt)}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Company Decision Remark */}
          {app.notes && (
            <div className="rounded-2xl border border-orange-500/30 bg-orange-500/5 p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-orange-700 dark:text-orange-400">
                <MessageSquareTextIcon className="size-4" />
                <span>Company Feedback &amp; Remark</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">{app.notes}</p>
            </div>
          )}

          {/* Submitted Profile Summary */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-foreground border-b border-border/60 pb-3">
              Submitted Application Details
            </h2>

            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl border border-border/60 bg-muted/20 p-3 space-y-1">
                <span className="text-[11px] text-muted-foreground block">Applicant</span>
                <p className="font-semibold text-foreground">{details.fullName}</p>
                {details.email && (
                  <p className="text-muted-foreground flex items-center gap-1.5">
                    <MailIcon className="size-3" />
                    {details.email}
                  </p>
                )}
                {details.phone && (
                  <p className="text-muted-foreground flex items-center gap-1.5">
                    <PhoneIcon className="size-3" />
                    {details.phone}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-border/60 bg-muted/20 p-3 space-y-1">
                <span className="text-[11px] text-muted-foreground block">Education</span>
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <GraduationCapIcon className="size-3.5 text-orange-500" />
                  {details.degreeName} · {details.branch}
                </p>
                <p className="text-muted-foreground">{details.university || "—"}</p>
                <p className="text-muted-foreground tabular-nums">
                  CGPA {details.cgpa || "—"} · Class of {details.graduationYear}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
              <span className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 font-medium text-foreground">
                Experience: {details.experienceType}
              </span>
              {details.cvFileName && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1 font-medium text-foreground">
                  <FileTextIcon className="size-3.5 text-orange-500" />
                  {details.cvFileName}
                </span>
              )}
              {details.linkedinUrl && (
                <a
                  href={details.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  LinkedIn <ExternalLinkIcon className="size-3" />
                </a>
              )}
              {details.githubUrl && (
                <a
                  href={details.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-foreground hover:underline font-medium"
                >
                  GitHub <ExternalLinkIcon className="size-3" />
                </a>
              )}
            </div>

            {details.experienceType === "Experienced" && details.experienceSummary && (
              <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs">
                <span className="text-[11px] font-medium text-muted-foreground block mb-1">
                  Experience Summary
                </span>
                <p className="text-foreground leading-relaxed">{details.experienceSummary}</p>
              </div>
            )}

            {details.coverLetter && (
              <div className="rounded-xl border border-border/60 bg-muted/20 p-3 text-xs">
                <span className="text-[11px] font-medium text-muted-foreground block mb-1">
                  Cover Note
                </span>
                <p className="text-foreground leading-relaxed">{details.coverLetter}</p>
              </div>
            )}
          </div>

          {/* 5-Vector Match Breakdown */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h2 className="text-sm font-semibold text-foreground">Match Score Breakdown</h2>
              <span className="text-xs text-muted-foreground tabular-nums">
                Overall {app.matchScore}%
              </span>
            </div>

            <div className="space-y-3 pt-1">
              <ScoreBar label="Technical Skill Alignment" score={app.scoreBreakdown.skillMatch} />
              <ScoreBar label="Academic Qualification" score={app.scoreBreakdown.qualification} />
              <ScoreBar label="Location Alignment" score={app.scoreBreakdown.location} />
              <ScoreBar label="Interest & Cover Fit" score={app.scoreBreakdown.interest} />
              <ScoreBar label="Experience Fit" score={app.scoreBreakdown.experience} />
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border/80 bg-card p-6 text-center shadow-sm space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Overall Match
            </span>
            <ScoreCircle score={app.matchScore} size="lg" />
            <p className="text-xs text-muted-foreground">
              {app.matchScore >= 85 ? "Strong Alignment" : "Competitive Applicant"}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-3">
            {app.status === "Applied" && (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                disabled={withdrawing}
                onClick={handleWithdraw}
                className="w-full rounded-xl font-semibold bg-rose-600 hover:bg-rose-500 text-white"
              >
                {withdrawing ? "Withdrawing..." : "Withdraw Application"}
              </Button>
            )}
            <Link
              href={ROUTES.student.applications}
              className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Back to Applications
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
