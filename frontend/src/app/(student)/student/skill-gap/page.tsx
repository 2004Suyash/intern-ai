"use client";

import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  ExternalLinkIcon,
  TrendingUpIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { LinkButton } from "@/components/ui/button";
import { mockInternships } from "@/data/internships";
import { useStudent } from "@/hooks/useStudent";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SkillResource {
  title: string;
  type: string;
  isFree: boolean;
  url: string;
}

interface SkillBenchmark {
  name: string;
  aliases?: string[];
  hoursNeeded: string;
  resources: SkillResource[];
}

const SKILL_BENCHMARKS: SkillBenchmark[] = [
  {
    name: "TypeScript",
    aliases: ["ts"],
    hoursNeeded: "12 hours",
    resources: [
      { title: "TypeScript Official Handbook", type: "Docs", isFree: true, url: "https://www.typescriptlang.org/docs/" },
      { title: "TypeScript Deep Dive", type: "Guide", isFree: true, url: "https://basarat.gitbook.io/typescript/" },
    ],
  },
  {
    name: "React",
    aliases: ["react.js", "reactjs"],
    hoursNeeded: "16 hours",
    resources: [
      { title: "React Official Documentation", type: "Docs", isFree: true, url: "https://react.dev/learn" },
      { title: "Full Stack Open – React", type: "Course", isFree: true, url: "https://fullstackopen.com/en/" },
    ],
  },
  {
    name: "Node.js",
    aliases: ["node", "nodejs"],
    hoursNeeded: "14 hours",
    resources: [
      { title: "Node.js Learn Guide", type: "Docs", isFree: true, url: "https://nodejs.org/en/learn" },
      { title: "Express & REST APIs Guide", type: "Docs", isFree: true, url: "https://expressjs.com/" },
    ],
  },
  {
    name: "Python",
    hoursNeeded: "15 hours",
    resources: [
      { title: "Python Official Tutorial", type: "Docs", isFree: true, url: "https://docs.python.org/3/tutorial/" },
      { title: "CS50's Introduction to Python", type: "Course", isFree: true, url: "https://cs50.harvard.edu/python/" },
    ],
  },
  {
    name: "SQL",
    aliases: ["mysql", "postgresql", "postgres"],
    hoursNeeded: "10 hours",
    resources: [
      { title: "PostgreSQL Tutorial", type: "Docs", isFree: true, url: "https://www.postgresqltutorial.com/" },
      { title: "SQLBolt Interactive Lessons", type: "Interactive", isFree: true, url: "https://sqlbolt.com/" },
    ],
  },
  {
    name: "Docker",
    aliases: ["docker & containerization", "containers"],
    hoursNeeded: "12 hours",
    resources: [
      { title: "Docker Getting Started", type: "Docs", isFree: true, url: "https://docs.docker.com/get-started/" },
      { title: "Play with Docker Classroom", type: "Interactive", isFree: true, url: "https://training.play-with-docker.com/" },
    ],
  },
  {
    name: "AWS",
    aliases: ["cloud", "amazon web services"],
    hoursNeeded: "18 hours",
    resources: [
      { title: "AWS Skill Builder Free Tier", type: "Course", isFree: true, url: "https://skillbuilder.aws/" },
      { title: "AWS Cloud Practitioner Essentials", type: "Docs", isFree: true, url: "https://aws.amazon.com/training/" },
    ],
  },
  {
    name: "System Design",
    aliases: ["system design & architecture", "architecture"],
    hoursNeeded: "20 hours",
    resources: [
      { title: "System Design Primer", type: "Guide", isFree: true, url: "https://github.com/donnemartin/system-design-primer" },
      { title: "ByteByteGo System Design Basics", type: "Articles", isFree: true, url: "https://blog.bytebytego.com/" },
    ],
  },
];

function normalizeSkill(value: string): string {
  return value.trim().toLowerCase();
}

export default function SkillGapPage() {
  const { student } = useStudent();

  const studentSkills = (student?.skills ?? [])
    .map((s) => (typeof s === "string" ? s : String((s as { name?: string })?.name ?? "")))
    .filter(Boolean);

  const studentSkillSet = new Set(studentSkills.map(normalizeSkill));

  const activeInternships = mockInternships.filter((i) => i.status === "Active");

  const evaluatedSkills = SKILL_BENCHMARKS.map((item) => {
    const matchNames = [item.name, ...(item.aliases ?? [])].map(normalizeSkill);
    const hasSkill = matchNames.some((alias) => studentSkillSet.has(alias));
    const demandCount = activeInternships.filter((internship) =>
      internship.requiredSkills.some((req) =>
        matchNames.some((alias) => normalizeSkill(req).includes(alias))
      )
    ).length;

    return {
      ...item,
      hasSkill,
      demandCount,
    };
  });

  const matchedBenchmarks = evaluatedSkills.filter((s) => s.hasSkill);
  const missingGaps = evaluatedSkills
    .filter((s) => !s.hasSkill)
    .sort((a, b) => b.demandCount - a.demandCount);

  const coveragePct = Math.round((matchedBenchmarks.length / evaluatedSkills.length) * 100);

  return (
    <div className="space-y-6">
      <PageHeader title="Skill Gap">
        <div className="flex items-center gap-2">
          <LinkButton
            href={ROUTES.student.profile}
            variant="outline"
            size="sm"
            className="rounded-xl font-medium"
          >
            Update Skills
          </LinkButton>
          <LinkButton
            href={ROUTES.student.careerRoadmap}
            size="sm"
            className="gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <span>Career Roadmap</span>
            <ArrowRightIcon className="size-3.5" />
          </LinkButton>
        </div>
      </PageHeader>

      {/* Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Your Skills</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{studentSkills.length}</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2Icon className="size-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Skills to Build</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{missingGaps.length}</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertTriangleIcon className="size-5" />
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Benchmark Coverage</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{coveragePct}%</p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <TrendingUpIcon className="size-5" />
          </div>
        </div>
      </div>

      {/* Current Skills */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Current Profile Skills</h3>
          <span className="text-xs text-muted-foreground">
            {matchedBenchmarks.length} of {evaluatedSkills.length} core skills matched
          </span>
        </div>
        {studentSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {studentSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
              >
                <CheckCircle2Icon className="size-3" />
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            No skills added to your profile yet. Add skills in Profile to compare against open roles.
          </p>
        )}
      </div>

      {/* Prioritized Skill Gaps */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">
            Recommended Skills to Learn
          </h3>
          <span className="text-xs text-muted-foreground">
            Ranked by demand across {activeInternships.length} active internships
          </span>
        </div>

        {missingGaps.length === 0 ? (
          <div className="rounded-2xl border border-emerald-500/25 bg-card p-8 text-center shadow-sm">
            <CheckCircle2Icon className="mx-auto mb-2.5 size-8 text-emerald-500" />
            <h4 className="text-sm font-semibold text-foreground">
              All core benchmark skills covered
            </h4>
            <p className="mt-1 text-xs text-muted-foreground">
              Your profile covers all evaluated core competencies. Explore internships or check Job Suitability for role-specific requirements.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {missingGaps.map((gap) => {
              const highDemand = gap.demandCount >= 3;
              return (
                <div
                  key={gap.name}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{gap.name}</h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Est. learning time: {gap.hoursNeeded}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {gap.demandCount > 0 && (
                        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">
                          {gap.demandCount} {gap.demandCount === 1 ? "role" : "roles"}
                        </span>
                      )}
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[11px] font-semibold",
                          highDemand
                            ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        )}
                      >
                        {highDemand ? "High Priority" : "Recommended"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border/60 pt-3">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Learning Resources
                    </p>
                    <div className="space-y-2">
                      {gap.resources.map((r) => (
                        <a
                          key={r.title}
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs transition-colors hover:border-primary/40 hover:bg-muted/40"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <BookOpenIcon className="size-3.5 shrink-0 text-primary" />
                            <span className="truncate font-medium text-foreground group-hover:text-primary transition-colors">
                              {r.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {r.isFree ? "Free" : r.type}
                            </span>
                            <ExternalLinkIcon className="size-3 text-muted-foreground" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
