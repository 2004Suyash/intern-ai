"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  AwardIcon,
  BarChart3Icon,
  CompassIcon,
  FileSearchIcon,
  GaugeIcon,
  SparklesIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TOOLS = [
  {
    name: "Resume ATS Checker",
    desc: "Scan PDF/DOCX formatting, keywords & impact score",
    href: ROUTES.student.resume,
    icon: FileSearchIcon,
    color: "text-orange-600 bg-orange-500/10 dark:text-orange-400",
  },
  {
    name: "Skill Gap Analysis",
    desc: "Identify missing industry skills and priority modules",
    href: ROUTES.student.skillGap,
    icon: BarChart3Icon,
    color: "text-rose-600 bg-rose-500/10 dark:text-rose-400",
  },
  {
    name: "Job Suitability Diagnostics",
    desc: "10-factor role fit prediction across open internships",
    href: ROUTES.student.suitability,
    icon: GaugeIcon,
    color: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    name: "AI Career Roadmap",
    desc: "Personalized learning milestones for your target role",
    href: ROUTES.student.careerRoadmap,
    icon: CompassIcon,
    color: "text-indigo-600 bg-indigo-500/10 dark:text-indigo-400",
  },
  {
    name: "Performance & Outcomes",
    desc: "Review mentor evaluations and skill growth radar",
    href: ROUTES.student.outcomes,
    icon: AwardIcon,
    color: "text-blue-600 bg-blue-500/10 dark:text-blue-400",
  },
];

export function AiAnalysisToolsCard() {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <SparklesIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">AI Career & Analysis Tools</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">5 tools</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 hover:border-orange-500/40 hover:bg-muted/40 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={cn("size-8 shrink-0 rounded-lg flex items-center justify-center", tool.color)}>
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs text-foreground group-hover:text-orange-500 transition-colors truncate">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">{tool.desc}</p>
                  </div>
                </div>
                <ArrowRightIcon className="size-3.5 text-muted-foreground group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
