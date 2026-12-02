"use client";

import { useState } from "react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  TargetIcon,
  TrendingUpIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ScoreBar, ScoreCircle } from "@/components/common/ScoreBar";
import { EmptyState } from "@/components/common/EmptyState";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockSuitabilityResults } from "@/data/suitability";
import { useStudent } from "@/hooks/useStudent";

const BREAKDOWN_LABELS: Record<string, string> = {
  skillMatch: "Skills Match",
  assessmentScore: "Assessment Score",
  qualification: "Degree Alignment",
  cgpa: "CGPA Standing",
  projects: "Projects",
  experience: "Experience",
  interests: "Interest Fit",
  preferences: "Role Preferences",
  location: "Location Match",
  workMode: "Work Mode Match",
};

export default function SuitabilityPage() {
  const { student, suitabilityResults } = useStudent();
  const isSeedStudent =
    student.id === "s1" || student.email?.toLowerCase() === "aarav@student.com";
  const results =
    suitabilityResults.length > 0
      ? suitabilityResults
      : isSeedStudent
      ? mockSuitabilityResults
      : [];
  const [selectedTab, setSelectedTab] = useState<string>(results[0]?.id || "");

  const topResult =
    results.length > 0 ? [...results].sort((a, b) => b.overallScore - a.overallScore)[0] : null;

  const avg =
    results.length > 0
      ? Math.round(results.reduce((s, r) => s + r.overallScore, 0) / results.length)
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader title="Job Suitability" />

      {/* Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Roles Evaluated</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{results.length}</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <TargetIcon className="size-5" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => topResult && setSelectedTab(topResult.id)}
          className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 text-left shadow-sm transition-colors hover:border-primary/40 cursor-pointer"
        >
          <div>
            <p className="text-xs font-medium text-muted-foreground">Highest Suitability</p>
            <p className="mt-1 text-2xl font-bold text-foreground">
              {topResult?.overallScore ?? 0}%
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <TrendingUpIcon className="size-5" />
          </div>
        </button>

        <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Average Score</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{avg}%</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <CheckCircle2Icon className="size-5" />
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            icon={TargetIcon}
            title="No suitability records found"
            description="Complete your profile preferences and apply to roles to view suitability breakdowns."
          />
        </div>
      ) : (
        <Tabs
          value={selectedTab || results[0]?.id}
          onValueChange={setSelectedTab}
          className="space-y-5"
        >
          <TabsList className="h-auto flex-wrap gap-1 rounded-2xl border border-border/80 bg-card p-1.5 shadow-sm">
            {results.map((r) => (
              <TabsTrigger
                key={r.id}
                value={r.id}
                className="rounded-xl px-3.5 py-1.5 text-xs font-medium data-active:bg-primary data-active:text-primary-foreground data-active:font-semibold shadow-none cursor-pointer"
              >
                {r.internshipTitle}
              </TabsTrigger>
            ))}
          </TabsList>

          {results.map((result) => (
            <TabsContent key={result.id} value={result.id} className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-3">
                {/* Score Summary */}
                <div className="flex flex-col items-center justify-center rounded-2xl border border-border/80 bg-card p-6 text-center shadow-sm">
                  <ScoreCircle score={result.overallScore} size="xl" />
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {result.internshipTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{result.companyName}</p>
                  <span
                    className={`mt-3 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
                      result.overallScore >= 80
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : result.overallScore >= 60
                        ? "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-400"
                        : "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    {result.overallScore >= 80
                      ? "Strong Fit"
                      : result.overallScore >= 60
                      ? "Moderate Fit"
                      : "Developing Fit"}
                  </span>
                </div>

                {/* Factor Breakdown */}
                <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <h3 className="text-sm font-semibold text-foreground">
                      Suitability Breakdown
                    </h3>
                    <span className="text-xs text-muted-foreground">10 criteria</span>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {Object.entries(result.breakdown).map(([key, val]) => (
                      <ScoreBar
                        key={key}
                        label={BREAKDOWN_LABELS[key] ?? key}
                        score={val}
                      />
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <CheckCircle2Icon className="size-4 text-emerald-500" />
                    <span>Strengths</span>
                  </div>
                  <ul className="space-y-2.5">
                    {result.strengths.map((s) => (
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

                {/* Areas to Improve */}
                <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm lg:col-span-2 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <AlertCircleIcon className="size-4 text-amber-500" />
                    <span>Areas to Improve</span>
                  </div>
                  <ul className="space-y-2.5">
                    {result.improvements.map((imp) => (
                      <li
                        key={imp}
                        className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed"
                      >
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}
