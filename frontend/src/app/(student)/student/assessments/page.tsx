"use client";

import { useState } from "react";
import {
  AwardIcon,
  Building2Icon,
  CheckCircle2Icon,
  CheckIcon,
  ClipboardCheckIcon,
  ClockIcon,
  PlayIcon,
  XCircleIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { mockAssessments, mockAssessmentResults } from "@/data/assessments";
import { formatDateTime } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import AssessmentModal from "@/features/student/assessments/AssessmentModal";

export default function AssessmentsPage() {
  const [activeAssessment, setActiveAssessment] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  const completedIds = new Set(mockAssessmentResults.map((r) => r.assessmentId));
  const pending = mockAssessments.filter((a) => !completedIds.has(a.id));
  const completed = mockAssessmentResults;

  const avgScore =
    completed.length > 0
      ? Math.round(completed.reduce((s, r) => s + r.percentage, 0) / completed.length)
      : 0;

  if (activeAssessment) {
    const assessment = mockAssessments.find((a) => a.id === activeAssessment);
    if (assessment) {
      return (
        <AssessmentModal
          assessment={assessment}
          onFinish={() => setActiveAssessment(null)}
        />
      );
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Assessments" />

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => setFilter(filter === "pending" ? "all" : "pending")}
          className={cn(
            "flex items-center justify-between rounded-2xl border bg-card p-5 text-left shadow-sm transition-colors cursor-pointer",
            filter === "pending"
              ? "border-primary/50"
              : "border-border/80 hover:border-primary/40"
          )}
        >
          <div>
            <p className="text-xs font-medium text-muted-foreground">Pending Tests</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{pending.length}</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ClockIcon className="size-5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFilter(filter === "completed" ? "all" : "completed")}
          className={cn(
            "flex items-center justify-between rounded-2xl border bg-card p-5 text-left shadow-sm transition-colors cursor-pointer",
            filter === "completed"
              ? "border-primary/50"
              : "border-border/80 hover:border-primary/40"
          )}
        >
          <div>
            <p className="text-xs font-medium text-muted-foreground">Completed</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{completed.length}</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2Icon className="size-5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setFilter("completed")}
          className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 text-left shadow-sm transition-colors hover:border-primary/40 cursor-pointer"
        >
          <div>
            <p className="text-xs font-medium text-muted-foreground">Average Score</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{avgScore}%</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <AwardIcon className="size-5" />
          </div>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-border/80 bg-card p-1.5 shadow-sm">
        {[
          { id: "all" as const, label: "All", count: mockAssessments.length },
          { id: "pending" as const, label: "Pending", count: pending.length },
          { id: "completed" as const, label: "Completed", count: completed.length },
        ].map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none",
                  isActive ? "bg-white/20 text-white" : "bg-muted text-foreground"
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Pending Assessments */}
      {(filter === "all" || filter === "pending") && (
        <div className="space-y-3.5">
          <h3 className="text-sm font-semibold text-foreground">
            Pending ({pending.length})
          </h3>

          {pending.length === 0 ? (
            <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
              <EmptyState
                icon={ClipboardCheckIcon}
                title="All caught up"
                description="You have completed all pending assessments."
              />
            </div>
          ) : (
            <div className="space-y-3">
              {pending.map((asmt) => (
                <div
                  key={asmt.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="truncate text-sm font-semibold text-foreground">
                          {asmt.title}
                        </h4>
                        {asmt.isRequired && (
                          <span className="rounded-md bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            Required
                          </span>
                        )}
                      </div>

                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2Icon className="size-3.5 shrink-0 text-primary/80" />
                        <span className="font-medium text-foreground/85">{asmt.companyName}</span>
                        <span>·</span>
                        <span className="truncate">{asmt.internshipTitle}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 rounded-md bg-muted/50 px-2 py-0.5">
                          <ClockIcon className="size-3 text-primary/80" />
                          {asmt.duration} min
                        </span>
                        <span className="rounded-md bg-muted/50 px-2 py-0.5">
                          {asmt.totalQuestions} questions
                        </span>
                        <span className="rounded-md bg-muted/50 px-2 py-0.5">
                          Pass {asmt.passingScore}%
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-border/60 pt-3 sm:border-t-0 sm:pt-0 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => setActiveAssessment(asmt.id)}
                        className="w-full gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground sm:w-auto cursor-pointer"
                      >
                        <PlayIcon className="size-3.5" />
                        <span>Start Assessment</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Completed Assessments */}
      {(filter === "all" || filter === "completed") && (
        <div className="space-y-3.5">
          <h3 className="text-sm font-semibold text-foreground">
            Completed ({completed.length})
          </h3>

          {completed.length === 0 ? (
            <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
              <EmptyState icon={CheckCircle2Icon} title="No completed assessments yet" />
            </div>
          ) : (
            <div className="space-y-3">
              {completed.map((result) => (
                <div
                  key={result.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="truncate text-sm font-semibold text-foreground">
                          {result.assessmentTitle}
                        </h4>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                            result.passed
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          )}
                        >
                          {result.passed ? (
                            <CheckIcon className="size-3" />
                          ) : (
                            <XCircleIcon className="size-3" />
                          )}
                          {result.passed ? "Passed" : "Failed"}
                        </span>
                      </div>

                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2Icon className="size-3.5 shrink-0 text-primary/80" />
                        <span className="font-medium text-foreground/85">{result.companyName}</span>
                        <span>·</span>
                        <span className="truncate">{result.internshipTitle}</span>
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                        <span>
                          {result.attempted}/{result.totalQuestions} attempted
                        </span>
                        <span>·</span>
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          {result.correct} correct
                        </span>
                        <span>·</span>
                        <span>{formatDateTime(result.completedAt)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 border-t border-border/60 pt-3 sm:border-t-0 sm:pt-0 shrink-0">
                      <div className="text-right">
                        <span className="text-xl font-bold text-foreground">
                          {result.percentage}%
                        </span>
                        <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${
                              result.passed ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                            style={{ width: `${result.percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
