"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  AwardIcon,
  BotIcon,
  ChevronRightIcon,
  FlaskConicalIcon,
  TargetIcon,
  TrendingUpIcon,
  ZapIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const AI_TOOLS = [
  { label: "Skill Gap Analysis", href: ROUTES.student.skillGap, icon: TrendingUpIcon, color: "text-purple-400 bg-purple-500/15" },
  { label: "Job Suitability", href: ROUTES.student.suitability, icon: TargetIcon, color: "text-blue-400 bg-blue-500/15" },
  { label: "Readiness Twin", href: ROUTES.student.readiness, icon: FlaskConicalIcon, color: "text-emerald-400 bg-emerald-500/15" },
  { label: "What-If Simulator", href: ROUTES.student.whatIf, icon: ZapIcon, color: "text-amber-400 bg-amber-500/15" },
  { label: "Career Roadmap", href: ROUTES.student.careerRoadmap, icon: AwardIcon, color: "text-primary bg-primary/15" },
];

export function AiAnalysisToolsCard() {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <BotIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">AI Analysis Tools</h3>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground font-bold uppercase">
            5 Tools
          </span>
        </div>

        <div className="mt-3.5 space-y-2">
          {AI_TOOLS.map(({ label, href, icon: Icon, color }) => (
            <Link
              key={label}
              href={href}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-2.5 transition-all hover:border-primary/50 hover:bg-muted/40 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={cn("size-8 shrink-0 rounded-xl flex items-center justify-center", color)}>
                  <Icon className="size-4" />
                </div>
                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  {label}
                </span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/10 text-center">
        <Link
          href={ROUTES.student.careerRoadmap}
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>View Milestone Pathway</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
