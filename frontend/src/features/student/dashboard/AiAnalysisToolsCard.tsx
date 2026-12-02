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
  { label: "Skill Gap Analysis", href: ROUTES.student.skillGap, icon: TrendingUpIcon, color: "text-orange-500 bg-orange-500/10" },
  { label: "Job Suitability", href: ROUTES.student.suitability, icon: TargetIcon, color: "text-blue-400 bg-blue-500/10" },
  { label: "Readiness Twin", href: ROUTES.student.readiness, icon: FlaskConicalIcon, color: "text-emerald-400 bg-emerald-500/10" },
  { label: "What-If Simulator", href: ROUTES.student.whatIf, icon: ZapIcon, color: "text-amber-400 bg-amber-500/10" },
  { label: "Career Roadmap", href: ROUTES.student.careerRoadmap, icon: AwardIcon, color: "text-orange-400 bg-orange-500/10" },
];

export function AiAnalysisToolsCard() {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card/90 p-5 shadow-xs flex flex-col justify-between dark:border-white/[0.08] dark:bg-[#0d1220]">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <BotIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Analysis Tools</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">
            5 tools
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {AI_TOOLS.map(({ label, href, icon: Icon, color }) => (
            <Link
              key={label}
              href={href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-2.5 transition-colors hover:border-orange-500/40 dark:border-white/[0.07] dark:bg-white/[0.02]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={cn("size-8 shrink-0 rounded-lg flex items-center justify-center", color)}>
                  <Icon className="size-4" />
                </div>
                <span className="text-xs font-medium text-foreground group-hover:text-orange-500 transition-colors truncate">
                  {label}
                </span>
              </div>
              <ChevronRightIcon className="size-4 text-muted-foreground group-hover:text-orange-500 shrink-0" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/[0.08] text-center">
        <Link
          href={ROUTES.student.careerRoadmap}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Open Career Roadmap</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
