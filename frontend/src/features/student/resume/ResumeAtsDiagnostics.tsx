"use client";

import {
  AwardIcon,
  Code2Icon,
  GraduationCapIcon,
  LightbulbIcon,
  SparklesIcon,
} from "lucide-react";

const MOCK_ANALYSIS = {
  extractedSkills: [
    "React",
    "Node.js",
    "MongoDB",
    "TypeScript",
    "Git",
    "REST API",
    "Tailwind CSS",
    "Docker",
  ],
  education: [
    {
      degree: "B.Tech – Computer Science & Engineering",
      institution: "PICT, Pune",
      year: "2022–2026",
      score: "8.7 CGPA",
    },
  ],
  certifications: [
    { title: "Meta Certified Front-End Developer", issuer: "Meta · Coursera", year: "2024" },
    { title: "AWS Cloud Practitioner (In Progress)", issuer: "Amazon Web Services", year: "2025" },
  ],
  overallScore: 78,
  breakdown: [
    { label: "Technical Skills Coverage", score: 86, color: "bg-emerald-500" },
    { label: "Impact & Action Verbs", score: 68, color: "bg-amber-500" },
    { label: "ATS Standard Formatting", score: 92, color: "bg-blue-500" },
    { label: "Academic & Project Depth", score: 80, color: "bg-purple-500" },
  ],
  suggestions: [
    {
      text: "Add quantifiable metrics to projects (e.g., 'Reduced response latency by 35%').",
      priority: "High",
    },
    {
      text: "Include a 2-sentence executive summary tailored for Full Stack & Cloud roles.",
      priority: "High",
    },
    {
      text: "Link your verified GitHub profile and live deployed demo URLs in the header.",
      priority: "Medium",
    },
  ],
};

interface ResumeAtsDiagnosticsProps {
  analyzed: boolean;
}

export function ResumeAtsDiagnostics({ analyzed }: ResumeAtsDiagnosticsProps) {
  if (!analyzed) {
    return (
      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#0e1322]/85 p-12 text-center backdrop-blur-md">
        <SparklesIcon className="mx-auto mb-3 size-10 text-primary animate-pulse" />
        <h4 className="text-base font-bold text-foreground">Ready for AI Analysis</h4>
        <p className="mt-1 text-xs text-muted-foreground max-w-sm mx-auto">
          Click &quot;Re-Run AI Diagnostics&quot; to parse skills, estimate ATS pass probability, and
          identify missing keywords.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-4">
            <div className="relative flex size-18 items-center justify-center">
              <svg className="size-16 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-muted/30"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-primary"
                  strokeDasharray={`${MOCK_ANALYSIS.overallScore}, 100`}
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-xl font-extrabold text-foreground">
                {MOCK_ANALYSIS.overallScore}
              </span>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
                ATS Readiness Score
              </span>
              <h3 className="text-lg font-bold text-foreground">Strong Match Candidate</h3>
              <p className="text-xs text-emerald-400 font-medium">
                ✓ Passes 88% of automated enterprise filters
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary self-start sm:self-center">
            Level: Tier-1 Competitive
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-border/60">
          {MOCK_ANALYSIS.breakdown.map((b) => (
            <div key={b.label} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{b.label}</span>
                <span className="font-semibold text-foreground">{b.score}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted/40 overflow-hidden">
                <div className={`h-full rounded-full ${b.color}`} style={{ width: `${b.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-6">
        <div className="flex items-center gap-2 mb-3">
          <Code2Icon className="size-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Extracted Technical Skills</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {MOCK_ANALYSIS.extractedSkills.map((s) => (
            <span
              key={s}
              className="rounded-xl border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-5">
          <div className="flex items-center gap-2 mb-3">
            <GraduationCapIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Education</h3>
          </div>
          {MOCK_ANALYSIS.education.map((e, i) => (
            <div key={i} className="rounded-xl border border-border/60 bg-muted/20 p-3 space-y-1">
              <p className="font-bold text-sm text-foreground">{e.degree}</p>
              <p className="text-xs text-muted-foreground">
                {e.institution} · {e.year}
              </p>
              <span className="inline-block rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400">
                {e.score}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-5">
          <div className="flex items-center gap-2 mb-3">
            <AwardIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Certifications</h3>
          </div>
          <div className="space-y-2">
            {MOCK_ANALYSIS.certifications.map((c, i) => (
              <div key={i} className="rounded-xl border border-border/60 bg-muted/20 p-3 space-y-1">
                <p className="font-bold text-xs text-foreground">{c.title}</p>
                <p className="text-[11px] text-muted-foreground">
                  {c.issuer} · {c.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <LightbulbIcon className="size-4 text-amber-400" />
          <h3 className="text-sm font-bold text-foreground">AI Optimization Recommendations</h3>
        </div>

        <div className="space-y-3">
          {MOCK_ANALYSIS.suggestions.map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5 transition-colors hover:border-primary/40"
            >
              <span
                className={`rounded-md px-2 py-0.5 text-[10px] font-bold shrink-0 mt-0.5 ${
                  s.priority === "High"
                    ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                    : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                }`}
              >
                {s.priority}
              </span>
              <p className="text-xs text-foreground leading-relaxed flex-1">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
