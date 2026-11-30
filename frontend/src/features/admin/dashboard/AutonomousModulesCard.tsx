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
    label: "AI Matching Matrix Engine",
    desc: "Batch score candidate suitability across all openings",
    href: ROUTES.admin.aiMatching,
    icon: BrainCircuitIcon,
    color: "text-primary bg-primary/15",
  },
  {
    label: "National Allocation Engine",
    desc: "Run Gale-Shapley quota-constrained fair matching",
    href: ROUTES.admin.allocations,
    icon: PlayIcon,
    color: "text-emerald-400 bg-emerald-500/15",
  },
  {
    label: "Fairness & Anti-Bias Audit",
    desc: "Monitor affirmative quotas and diversity distribution",
    href: ROUTES.admin.fairness,
    icon: ScaleIcon,
    color: "text-blue-400 bg-blue-500/15",
  },
  {
    label: "Automated Reallocation Hub",
    desc: "Reassign vacant seats from withdrawn candidates",
    href: ROUTES.admin.reallocation,
    icon: RefreshCwIcon,
    color: "text-amber-400 bg-amber-500/15",
  },
];

export function AutonomousModulesCard() {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <BrainCircuitIcon className="size-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Autonomous Engine Modules</h3>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground font-bold uppercase">
          Admin Ops
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {ADMIN_OPS_MODULES.map((module) => (
          <Link
            key={module.label}
            href={module.href}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-2.5 transition-all hover:border-primary/50 hover:bg-muted/40 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.02]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={cn("size-8 rounded-xl flex items-center justify-center", module.color)}>
                <module.icon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  {module.label}
                </p>
                <p className="text-[10px] text-muted-foreground truncate">{module.desc}</p>
              </div>
            </div>
            <ChevronRightIcon className="size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        ))}
      </div>
    </Card>
  );
}
