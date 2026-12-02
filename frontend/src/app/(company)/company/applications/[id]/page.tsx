"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  CheckIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  MailIcon,
  PhoneIcon,
  XIcon,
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
import { companyApiService } from "@/services/api/companyApiService";
import { ensureBackendAccessToken } from "@/services/auth/sessionSync";
import type { Application } from "@/types/application";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CompanyApplicationDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [app, setApp] = useState<Application | null>(() => getMergedApplicationById(id));
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [remark, setRemark] = useState<string>(() => getMergedApplicationById(id)?.notes || "");
  const [remarkError, setRemarkError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const next = getMergedApplicationById(id);
      if (next) {
        setApp(next);
        setRemark((prev) => (prev === "" && next.notes ? next.notes : prev));
      }
    };
    sync();
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, sync);

    (async () => {
      if (!/^[a-f\d]{24}$/i.test(id)) return;
      try {
        const token = await ensureBackendAccessToken();
        if (!token) return;
        const res = (await companyApiService.getApplicationById(id)) as {
          data?: Record<string, unknown>;
        };
        if (res?.data) {
          const normalized = normalizeBackendApplication(res.data);
          setApp(normalized);
          if (normalized.notes) setRemark(normalized.notes);
        }
      } catch {
        // Keep local store data
      }
    })();

    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, sync);
  }, [id]);

  if (!app) {
    return (
      <div className="space-y-4">
        <Link
          href={ROUTES.company.applications}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to applications</span>
        </Link>
        <div className="rounded-xl border border-border bg-card shadow-xs">
          <EmptyState title="Application not found" />
        </div>
      </div>
    );
  }

  const details = buildFallbackApplicantDetails(app);
  const initials = (details.fullName || app.studentName)?.slice(0, 2).toUpperCase() || "ST";

  async function handleApprove() {
    if (!app || saving) return;
    setSaving(true);
    setFeedbackBanner(null);
    setRemarkError(null);
    setShowRejectForm(false);
    try {
      const updated = await updateApplicationDecisionWorkflow({
        applicationId: app.id,
        status: "Allocated",
        notes: "",
      });
      if (updated) setApp(updated);
      setRemark("");
      setFeedbackBanner("Application approved — visible to the candidate.");
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmReject() {
    if (!app || saving) return;
    const trimmed = remark.trim();
    if (!trimmed) {
      setRemarkError("Please enter a remark or reason before rejecting.");
      return;
    }

    setSaving(true);
    setFeedbackBanner(null);
    setRemarkError(null);
    try {
      const updated = await updateApplicationDecisionWorkflow({
        applicationId: app.id,
        status: "Rejected",
        notes: trimmed,
      });
      if (updated) setApp(updated);
      setShowRejectForm(false);
      setFeedbackBanner("Application rejected with remark — visible to the candidate.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5 pb-12">
      {/* Top Back Link */}
      <div>
        <Link
          href={ROUTES.company.applications}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to applications</span>
        </Link>
      </div>

      {/* Candidate Header */}
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-12 items-center justify-center rounded-lg border border-border bg-muted/50 text-foreground font-semibold text-sm shrink-0">
              {initials}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-semibold tracking-tight text-foreground">
                  {details.fullName}
                </h1>
                <StatusBadge status={app.status} />
                <span className="rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {details.experienceType}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Applied for <span className="font-medium text-foreground">{app.internshipTitle}</span>{" "}
                · {formatDate(app.appliedAt)} ({formatRelativeTime(app.appliedAt)})
              </p>
            </div>
          </div>

          {(details.linkedinUrl || details.githubUrl) && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {details.linkedinUrl && (
                <a
                  href={details.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLinkIcon className="size-3 text-muted-foreground" />
                </a>
              )}
              {details.githubUrl && (
                <a
                  href={details.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon className="size-3 text-muted-foreground" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-5 lg:grid-cols-3 items-start">
        {/* Left 2 Columns: Unified Candidate Profile + Match Breakdown */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-xl border border-border bg-card shadow-xs divide-y divide-border">
            {/* Contact & Education */}
            <div className="p-5 sm:p-6 space-y-4">
              <h2 className="text-sm font-semibold text-foreground">Candidate profile</h2>

              <div className="grid gap-5 sm:grid-cols-2 text-sm">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-muted-foreground block">
                    Contact details
                  </span>
                  <p className="font-medium text-foreground">{details.fullName}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MailIcon className="size-3.5 shrink-0" />
                    <span>{details.email || "Not provided"}</span>
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <PhoneIcon className="size-3.5 shrink-0" />
                    <span>{details.phone || "Not provided"}</span>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-muted-foreground block">
                    Education
                  </span>
                  <p className="font-medium text-foreground">
                    {details.degreeName} in {details.branch}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {details.university || "Not specified"}
                  </p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    CGPA: {details.cgpa ? `${details.cgpa} / 10.0` : "—"} · Class of{" "}
                    {details.graduationYear}
                  </p>
                </div>
              </div>
            </div>

            {/* Experience & Skills */}
            <div className="p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Experience</span>
                  <span className="text-xs font-medium text-foreground">
                    {details.experienceType}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {details.experienceType === "Experienced" && details.experienceSummary
                    ? details.experienceSummary
                    : "Fresher candidate seeking internship experience."}
                </p>
              </div>

              {details.coverLetter && (
                <div className="space-y-1 pt-2 border-t border-border/60">
                  <span className="text-xs font-medium text-muted-foreground block">
                    Candidate note
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {details.coverLetter}
                  </p>
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-border/60">
                <span className="text-xs font-medium text-muted-foreground block">
                  Technical skills
                </span>
                {details.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {details.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">No technical skills specified.</p>
                )}
              </div>
            </div>

            {/* Resume / CV Row */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-muted/40 text-foreground shrink-0">
                    <FileTextIcon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">Resume / CV</p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {details.cvFileName || "No file attached"}
                    </p>
                  </div>
                </div>

                {details.cvUrl && (
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={details.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <ExternalLinkIcon className="size-3.5" />
                      <span>Preview</span>
                    </a>
                    <a
                      href={details.cvUrl}
                      download={details.cvFileName || "candidate-cv.pdf"}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-foreground px-3 text-xs font-medium text-background hover:opacity-90 transition-opacity"
                    >
                      <DownloadIcon className="size-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Match Breakdown */}
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h2 className="text-sm font-semibold text-foreground">Role match breakdown</h2>
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                Overall {app.matchScore}%
              </span>
            </div>

            <div className="space-y-3">
              <ScoreBar label="Skill alignment" score={app.scoreBreakdown.skillMatch} />
              <ScoreBar label="Qualification" score={app.scoreBreakdown.qualification} />
              <ScoreBar label="Location fit" score={app.scoreBreakdown.location} />
              <ScoreBar label="Interest & motivation" score={app.scoreBreakdown.interest} />
              <ScoreBar label="Experience" score={app.scoreBreakdown.experience} />
            </div>
          </div>
        </div>

        {/* Right Sidebar: Decision & Remarks */}
        <div className="space-y-5 lg:sticky lg:top-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-xs space-y-5">
            {/* Fit Score Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div>
                <span className="text-xs font-medium text-muted-foreground block">
                  Overall match
                </span>
                <p className="text-lg font-semibold text-foreground tabular-nums mt-0.5">
                  {app.matchScore}%
                </p>
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  {app.matchScore >= 80 ? "Strong fit" : "Eligible candidate"}
                </span>
              </div>
              <ScoreCircle score={app.matchScore} size="sm" />
            </div>

            {/* Decision & Note Form */}
            <div className="space-y-3.5">
              <div>
                <h2 className="text-sm font-semibold text-foreground">Review &amp; decision</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Approve the candidate or reject with a brief remark.
                </p>
              </div>

              {feedbackBanner && (
                <div className="flex items-start gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2Icon className="size-4 shrink-0 mt-0.5" />
                  <span>{feedbackBanner}</span>
                </div>
              )}

              {app.status === "Rejected" && app.notes && !showRejectForm && (
                <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-3 text-xs space-y-1">
                  <span className="font-semibold text-rose-700 dark:text-rose-400 block">
                    Rejection remark
                  </span>
                  <p className="text-foreground/90 leading-relaxed">{app.notes}</p>
                </div>
              )}

              {showRejectForm ? (
                <div className="space-y-2.5 pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground block">
                      Rejection remark
                    </label>
                    <textarea
                      rows={3}
                      value={remark}
                      onChange={(e) => {
                        setRemark(e.target.value);
                        if (remarkError) setRemarkError(null);
                      }}
                      placeholder="Write reason or feedback for rejecting this application..."
                      className="w-full rounded-lg border border-border bg-background/50 dark:bg-background p-3 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-foreground/50 focus:bg-card focus:ring-2 focus:ring-ring/20"
                    />
                    {remarkError && (
                      <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                        {remarkError}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={saving}
                      onClick={() => {
                        setShowRejectForm(false);
                        setRemarkError(null);
                      }}
                      className="h-9 rounded-lg text-xs font-medium"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      disabled={saving}
                      onClick={handleConfirmReject}
                      className="h-9 gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white"
                    >
                      <XIcon className="size-3.5" />
                      <span>Confirm Reject</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Button
                    type="button"
                    disabled={saving || app.status === "Allocated"}
                    onClick={handleApprove}
                    className="h-9 gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white"
                  >
                    <CheckIcon className="size-3.5" />
                    <span>{app.status === "Allocated" ? "Approved" : "Approve"}</span>
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    disabled={saving}
                    onClick={() => {
                      setShowRejectForm(true);
                      setFeedbackBanner(null);
                    }}
                    className="h-9 gap-1.5 rounded-lg border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                  >
                    <XIcon className="size-3.5" />
                    <span>Reject</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
