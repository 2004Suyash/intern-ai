"use client";

import {
  AwardIcon,
  BarChart3Icon,
  BookOpenIcon,
  CheckCircle2Icon,
  StarIcon,
  TrendingUpIcon,
} from "lucide-react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import {
  mockCompanyEvaluations,
  mockInternshipOutcomes,
} from "@/data/evaluations";
import { useStudent } from "@/hooks/useStudent";

export default function OutcomesPage() {
  const { student, outcomes: userOutcomes } = useStudent();
  const isSeedStudent =
    student.id === "s1" || student.email?.toLowerCase() === "aarav@student.com";
  const rawOutcomes =
    userOutcomes && userOutcomes.length > 0
      ? userOutcomes
      : isSeedStudent
      ? mockInternshipOutcomes
      : [];
  const outcome = rawOutcomes[0];

  const evals = mockCompanyEvaluations.filter((e) => e.studentId === student?.id);
  const evaluation = evals.length > 0 ? evals[0] : isSeedStudent ? mockCompanyEvaluations[0] : null;

  if (!outcome) {
    return (
      <div className="space-y-6">
        <PageHeader title="Performance" />
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            icon={BarChart3Icon}
            title="No performance outcomes yet"
            description="Your evaluation summary will appear here once your internship review is completed."
          />
        </div>
      </div>
    );
  }

  const radarData = evaluation
    ? [
        { subject: "Technical", score: evaluation.technicalPerformance * 20 },
        { subject: "Projects", score: evaluation.projectPerformance * 20 },
        { subject: "Communication", score: evaluation.communication * 20 },
        { subject: "Discipline", score: evaluation.discipline * 20 },
        { subject: "Overall", score: evaluation.overallPerformance * 20 },
      ]
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Performance"
        description={`${outcome.internshipTitle} · ${outcome.companyName}`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2Icon className="size-3.5" />
          Evaluated
        </span>
      </PageHeader>

      {/* Summary Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Overall Performance</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              {outcome.overallPerformance}%
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <AwardIcon className="size-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Learning Outcome</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              {outcome.learningOutcome}%
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BookOpenIcon className="size-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Employer Rating</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{outcome.satisfaction}%</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <StarIcon className="size-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Skill Growth</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              +{outcome.skillGrowthPercent}%
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <TrendingUpIcon className="size-5" />
          </div>
        </div>
      </div>

      {/* Radar Chart + Skills Gained */}
      <div className="grid gap-5 lg:grid-cols-2">
        {radarData.length > 0 && (
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <h3 className="text-sm font-semibold text-foreground">Evaluation Breakdown</h3>
              <span className="text-xs text-muted-foreground">Mentor review</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="currentColor" className="text-border" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <Radar
                    name="Performance"
                    dataKey="score"
                    stroke="#f97316"
                    fill="#f97316"
                    fillOpacity={0.22}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h3 className="text-sm font-semibold text-foreground">Skills Gained</h3>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              +{outcome.skillGrowthPercent}% growth
            </span>
          </div>
          <div className="space-y-3.5 pt-1">
            {outcome.skillsGained.map((skill, i) => {
              const pct = Math.min(96, 82 + i * 3);
              return (
                <div key={skill} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-foreground">{skill}</span>
                    <span className="font-semibold text-foreground">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Strengths & Mentor Comments */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <CheckCircle2Icon className="size-4 text-emerald-500" />
            <span>Key Strengths</span>
          </div>
          <ul className="space-y-2.5">
            {outcome.strengths.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {evaluation && (
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">Mentor Remarks</h3>
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                Recommended
              </span>
            </div>
            {evaluation.comments && (
              <p className="rounded-xl border border-border/60 bg-muted/20 p-3.5 text-xs text-foreground/90 leading-relaxed">
                {evaluation.comments}
              </p>
            )}
            <p className="text-[11px] text-muted-foreground">
              Reviewed by {evaluation.companyName || outcome.companyName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
