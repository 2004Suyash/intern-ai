"use client";

import Link from "next/link";
import {
  BrainCircuitIcon,
  ChevronRightIcon,
  PlayIcon,
  RefreshCwIcon,
  ScaleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ADMIN_OPS_MODULES = [
  {
    label: "AI Matching Engine",
    desc: "Score candidate suitability across open internships",
    href: ROUTES.admin.aiMatching,
    icon: BrainCircuitIcon,
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  {
    label: "Allocation Engine",
    desc: "Run quota-constrained Gale-Shapley matching",
    href: ROUTES.admin.allocations,
    icon: PlayIcon,
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    label: "Fairness & Bias Audit",
    desc: "Monitor affirmative quotas and diversity distribution",
    href: ROUTES.admin.fairness,
    icon: ScaleIcon,
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    label: "Reallocation Hub",
    desc: "Reassign vacant seats from withdrawn candidates",
    href: ROUTES.admin.reallocation,
    icon: RefreshCwIcon,
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

export function AutonomousModulesCard() {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BrainCircuitIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Allocation &amp; Fairness Tools</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">Quick access</span>
        </div>

        <div className="mt-4 space-y-2.5">
          {ADMIN_OPS_MODULES.map((module) => (
            <Link
              key={module.label}
              href={module.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 transition-colors hover:border-orange-500/40 hover:bg-muted/40 dark:bg-white/[0.02]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={cn(
                    "size-8 rounded-lg flex items-center justify-center shrink-0",
                    module.color
                  )}
                >
                  <module.icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors truncate">
                    {module.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">{module.desc}</p>
                </div>
              </div>
              <ChevronRightIcon className="size-4 text-muted-foreground/60 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}
