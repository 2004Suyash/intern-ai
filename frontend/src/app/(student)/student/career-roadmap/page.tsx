"use client";

import { useState } from "react";
import {
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  LockIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { LinkButton } from "@/components/ui/button";
import { useStudent } from "@/hooks/useStudent";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  skills: string[];
  timeframe: string;
}

const ROADMAP: RoadmapStep[] = [
  {
    id: 1,
    title: "Core CS Fundamentals & Logic",
    description:
      "Build foundations in data structures, algorithms, problem solving, and version control.",
    skills: ["Data Structures", "Algorithms", "JavaScript", "Python", "Git"],
    timeframe: "Year 1–2",
  },
  {
    id: 2,
    title: "Frontend & Web Development",
    description:
      "Build responsive web interfaces using React, TypeScript, Next.js, and modern CSS.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "REST API"],
    timeframe: "Year 2–3",
  },
  {
    id: 3,
    title: "Backend, Databases & Cloud",
    description:
      "Design APIs, work with SQL and NoSQL databases, and containerize services with Docker.",
    skills: ["Node.js", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    timeframe: "Year 3",
  },
  {
    id: 4,
    title: "Internship & Production Readiness",
    description:
      "Ship end-to-end projects, learn system design basics, and complete technical assessments.",
    skills: ["System Design", "CI/CD", "Testing", "Code Review"],
    timeframe: "Year 3–4",
  },
  {
    id: 5,
    title: "Full-Time Placement Readiness",
    description:
      "Convert internship experience into full-time engineering offers through portfolio depth.",
    skills: ["Architecture", "Distributed Systems", "Technical Communication"],
    timeframe: "Year 4",
  },
];

function getStorageKey(userId?: string): string {
  return `internai_roadmap_completed_${userId || "guest"}`;
}

function loadCompletedIds(userId?: string): number[] {
  if (typeof window === "undefined") return [1];
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [1];
}

export default function CareerRoadmapPage() {
  const { student } = useStudent();
  const [completedIds, setCompletedIds] = useState<number[]>(() =>
    loadCompletedIds(student?.userId)
  );

  const studentSkillSet = new Set(
    (student?.skills ?? [])
      .map((s) => (typeof s === "string" ? s : String((s as { name?: string })?.name ?? "")))
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );

  const toggleStep = (id: number) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(getStorageKey(student?.userId), JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
      }
      return next;
    });
  };

  const completedCount = completedIds.length;
  const progress = Math.round((completedCount / ROADMAP.length) * 100);
  const firstPendingId = ROADMAP.find((s) => !completedIds.includes(s.id))?.id ?? null;

  return (
    <div className="space-y-6">
      <PageHeader title="Career Roadmap">
        <div className="flex items-center gap-2">
          <LinkButton
            href={ROUTES.student.skillGap}
            variant="outline"
            size="sm"
            className="rounded-xl font-medium"
          >
            View Skill Gap
          </LinkButton>
        </div>
      </PageHeader>

      {/* Overall Progress Card */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="font-semibold text-foreground">Roadmap Progress</span>
          <span className="font-semibold text-primary">{progress}% complete</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-muted-foreground">
          <span>
            {completedCount} of {ROADMAP.length} milestones completed · Click a milestone badge to
            update status
          </span>
          <span className="font-medium text-foreground">
            Class of {student?.graduationYear || 2026}
          </span>
        </div>
      </div>

      {/* Milestone Timeline */}
      <div className="relative pl-1">
        <div className="absolute left-6 top-7 bottom-7 w-px bg-border" />

        <div className="space-y-4">
          {ROADMAP.map((step) => {
            const isCompleted = completedIds.includes(step.id);
            const isCurrent = !isCompleted && step.id === firstPendingId;

            return (
              <div key={step.id} className="relative flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => toggleStep(step.id)}
                  title={isCompleted ? "Mark incomplete" : "Mark completed"}
                  className={cn(
                    "relative z-10 mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-semibold transition-colors cursor-pointer",
                    isCompleted
                      ? "bg-emerald-500 text-white"
                      : isCurrent
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/15"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/40"
                  )}
                >
                  {isCompleted ? (
                    <CheckIcon className="size-4" />
                  ) : isCurrent ? (
                    <span>{step.id}</span>
                  ) : (
                    <LockIcon className="size-3.5" />
                  )}
                </button>

                <div
                  className={cn(
                    "flex-1 rounded-2xl border bg-card p-5 shadow-sm transition-colors",
                    isCurrent ? "border-primary/40" : "border-border/80"
                  )}
                >
                  <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                      <button
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                          isCompleted
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                            : isCurrent
                            ? "border-primary/25 bg-primary/10 text-primary"
                            : "border-border bg-muted/40 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {isCompleted ? "Completed" : isCurrent ? "In Progress" : "Upcoming"}
                      </button>
                    </div>

                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <ClockIcon className="size-3.5 text-primary/80 shrink-0" />
                      {step.timeframe}
                    </span>
                  </div>

                  <p className="mb-3.5 text-xs text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {step.skills.map((skill) => {
                      const hasSkill = studentSkillSet.has(skill.toLowerCase());
                      return (
                        <span
                          key={skill}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-0.5 text-xs font-medium",
                            hasSkill
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : isCurrent
                              ? "border-primary/20 bg-primary/8 text-primary"
                              : "border-border/70 bg-muted/40 text-muted-foreground"
                          )}
                        >
                          {hasSkill && <CheckCircle2Icon className="size-3" />}
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
