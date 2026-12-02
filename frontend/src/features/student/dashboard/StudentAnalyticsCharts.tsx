"use client";

import Link from "next/link";
import {
  ActivityIcon,
  ArrowRightIcon,
  BarChart3Icon,
  RadarIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import type { AssessmentResult } from "@/types/assessment";
import type { Recommendation } from "@/types/recommendation";
import type { SuitabilityResult } from "@/types/suitability";

interface StudentAnalyticsChartsProps {
  recommendations: Recommendation[];
  assessmentResults: AssessmentResult[];
  suitabilityResults: SuitabilityResult[];
  readiness: {
    skillReadiness: number;
    assessmentReadiness: number;
    projectReadiness: number;
    overallReadiness: number;
  };
  profileCompletion: number;
}

function truncateLabel(value: string, max = 14) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

export function StudentAnalyticsCharts({
  recommendations,
  assessmentResults,
  suitabilityResults,
  readiness,
  profileCompletion,
}: StudentAnalyticsChartsProps) {
  const matchBarData = recommendations.slice(0, 5).map((rec) => ({
    name: truncateLabel(rec.companyName, 12),
    role: rec.internshipTitle,
    company: rec.companyName,
    matchScore: rec.matchScore,
    skillMatch: rec.scoreBreakdown?.skillMatch ?? rec.matchScore,
  }));

  const avgMatchScore =
    recommendations.length > 0
      ? Math.round(
          recommendations.reduce((acc, rec) => acc + rec.matchScore, 0) / recommendations.length
        )
      : 0;

  const assessmentTrendData = assessmentResults.map((res, index) => ({
    name: truncateLabel(res.assessmentTitle.replace(/ Assessment$/i, ""), 14) || `Test ${index + 1}`,
    fullTitle: res.assessmentTitle,
    company: res.companyName,
    score: res.percentage,
    accuracy:
      res.attempted > 0 ? Math.round((res.correct / res.attempted) * 100) : res.percentage,
    passed: res.passed,
  }));

  const avgAssessment =
    assessmentResults.length > 0
      ? Math.round(
          assessmentResults.reduce((sum, item) => sum + item.percentage, 0) /
            assessmentResults.length
        )
      : 0;
  const bestAssessment =
    assessmentResults.length > 0
      ? Math.max(...assessmentResults.map((item) => item.percentage))
      : 0;

  const topSuitability = suitabilityResults[0];
  const radarData = topSuitability
    ? [
        { dimension: "Skills", score: topSuitability.breakdown.skillMatch },
        { dimension: "Assessments", score: topSuitability.breakdown.assessmentScore },
        { dimension: "Projects", score: topSuitability.breakdown.projects },
        { dimension: "Academic", score: topSuitability.breakdown.cgpa },
        { dimension: "Qualification", score: topSuitability.breakdown.qualification },
        { dimension: "Experience", score: topSuitability.breakdown.experience },
      ]
    : [
        { dimension: "Skills", score: readiness.skillReadiness },
        { dimension: "Assessments", score: readiness.assessmentReadiness },
        { dimension: "Projects", score: readiness.projectReadiness },
        { dimension: "Profile", score: profileCompletion },
        { dimension: "Overall", score: readiness.overallReadiness },
      ];

  const radarSummaryScore = topSuitability
    ? topSuitability.overallScore
    : readiness.overallReadiness;

  const hasRadarMetrics =
    Boolean(topSuitability) ||
    radarData.filter((item) => item.score > 0).length >= 2;

  return (
    <div className="space-y-5">
      {/* Row 1: Match Comparison Bar Chart + Competency Radar */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7 rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between border-b border-border/60 pb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BarChart3Icon className="size-4 text-orange-500 shrink-0" />
                <h3 className="text-sm font-semibold text-foreground">
                  Internship Match & Skill Fit
                </h3>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                AI match score vs skill alignment across top recommended roles
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-muted-foreground">
                <span className="size-2 rounded-full bg-orange-500" />
                Match
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500" />
                Skill Fit
              </span>
            </div>
          </div>

          <div className="mt-3 h-56 w-full">
            {matchBarData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={matchBarData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="currentColor"
                    className="text-border"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                  />
                  <Tooltip
                    cursor={{ fill: "var(--muted)", opacity: 0.35 }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const row = payload[0].payload as (typeof matchBarData)[number];
                      return (
                        <div className="rounded-xl border border-border bg-popover p-3 text-xs text-popover-foreground shadow-md space-y-1">
                          <p className="font-semibold text-foreground">{row.role}</p>
                          <p className="text-muted-foreground">{row.company}</p>
                          <div className="pt-1 flex items-center gap-3 tabular-nums">
                            <span className="text-orange-500 font-medium">
                              Match: {row.matchScore}%
                            </span>
                            <span className="text-emerald-500 font-medium">
                              Skills: {row.skillMatch}%
                            </span>
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar
                    dataKey="matchScore"
                    name="Overall Match"
                    fill="#f97316"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={24}
                  />
                  <Bar
                    dataKey="skillMatch"
                    name="Skill Fit"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2.5 text-center px-4">
                <p className="text-xs text-muted-foreground">
                  Add your technical skills in Profile to view live internship match scores.
                </p>
                <Link
                  href={ROUTES.student.profile}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <span>Update Profile</span>
                  <ArrowRightIcon className="size-3" />
                </Link>
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-muted-foreground">
              Average Match:{" "}
              <strong className="text-foreground tabular-nums">{avgMatchScore}%</strong> across{" "}
              <strong className="text-foreground tabular-nums">{recommendations.length}</strong>{" "}
              matched internships
            </span>
            <Link
              href={ROUTES.student.internships}
              className="font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Matches</span>
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </Card>

        <Card className="lg:col-span-5 rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <RadarIcon className="size-4 text-indigo-500" />
                <h3 className="text-sm font-semibold text-foreground">Candidate Competency Radar</h3>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {topSuitability
                  ? `${topSuitability.internshipTitle} · ${topSuitability.companyName}`
                  : "Your live skills, profile & readiness metrics"}
              </p>
            </div>
            <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
              {radarSummaryScore}% Ready
            </span>
          </div>

          <div className="mt-2 h-56 w-full">
            {hasRadarMetrics ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                  <PolarGrid stroke="currentColor" className="text-border" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0].payload as (typeof radarData)[number];
                      return (
                        <div className="rounded-xl border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md">
                          <span className="font-semibold">{item.dimension}:</span>{" "}
                          <span className="tabular-nums text-indigo-500 font-semibold">
                            {item.score}%
                          </span>
                        </div>
                      );
                    }}
                  />
                  <Radar
                    name="Competency"
                    dataKey="score"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.22}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center px-4">
                <p className="text-xs text-muted-foreground">
                  Complete your skills, resume, or assessments to generate your competency radar.
                </p>
                <Link
                  href={ROUTES.student.profile}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <span>Complete Profile</span>
                  <ArrowRightIcon className="size-3" />
                </Link>
              </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              {topSuitability ? (
                <>
                  Strength:{" "}
                  <strong className="text-foreground">
                    {topSuitability.strengths?.[0] ?? "Core Technical Stack"}
                  </strong>
                </>
              ) : (
                <>
                  Profile Readiness:{" "}
                  <strong className="text-foreground tabular-nums">{radarSummaryScore}%</strong>
                </>
              )}
            </span>
            <Link
              href={ROUTES.student.suitability}
              className="font-medium text-indigo-500 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Diagnostics</span>
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </Card>
      </div>

      {/* Row 2: Assessment Score & Accuracy Trend Area Chart */}
      <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <ActivityIcon className="size-4 text-blue-500" />
              <h3 className="text-sm font-semibold text-foreground">
                Assessment Score & Accuracy Analytics
              </h3>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Verified test performance across technical and domain assessments
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground tabular-nums">
              Avg Score: <strong className="text-foreground">{avgAssessment}%</strong>
            </span>
            <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-400 tabular-nums">
              Peak: <strong>{bestAssessment}%</strong>
            </span>
            <Link
              href={ROUTES.student.assessments}
              className="font-medium text-blue-500 hover:underline inline-flex items-center gap-1"
            >
              <span>All Tests</span>
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-4 h-56 w-full">
          {assessmentTrendData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={assessmentTrendData}
                margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="assessmentScoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="assessmentAccuracyFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="currentColor"
                  className="text-border"
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload as (typeof assessmentTrendData)[number];
                    return (
                      <div className="rounded-xl border border-border bg-popover p-3 text-xs text-popover-foreground shadow-md space-y-1">
                        <p className="font-semibold text-foreground">{row.fullTitle}</p>
                        <p className="text-muted-foreground">{row.company}</p>
                        <div className="pt-1 flex items-center gap-3 tabular-nums">
                          <span className="text-blue-500 font-medium">Score: {row.score}%</span>
                          <span className="text-emerald-500 font-medium">
                            Accuracy: {row.accuracy}%
                          </span>
                        </div>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Score"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#assessmentScoreFill)"
                />
                <Area
                  type="monotone"
                  dataKey="accuracy"
                  name="Accuracy"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="url(#assessmentAccuracyFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              Complete an assessment to view your score progression chart.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
