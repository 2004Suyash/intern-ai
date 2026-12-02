"use client";

import type { ElementType } from "react";
import { ShieldCheckIcon, SparklesIcon, UsersIcon } from "lucide-react";

interface FeatureRow {
  icon: ElementType;
  title: string;
  subtitle: string;
}

const FEATURES: FeatureRow[] = [
  {
    icon: SparklesIcon,
    title: "AI Skill Matching",
    subtitle: "Ranked internships & ATS resume scoring",
  },
  {
    icon: ShieldCheckIcon,
    title: "Fair Quota Allocation",
    subtitle: "Transparent merit and policy rules",
  },
  {
    icon: UsersIcon,
    title: "Unified Portals",
    subtitle: "Student, Company, and Admin access",
  },
];

interface AuthBrandPanelProps {
  mode?: "login" | "register";
}

export function AuthBrandPanel({ mode = "login" }: AuthBrandPanelProps) {
  return (
    <section className="space-y-6 max-w-md">
      <div className="space-y-3">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground dark:text-white leading-[1.15]">
          Smart Internship{" "}
          <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 dark:from-orange-400 dark:via-amber-400 dark:to-orange-500 bg-clip-text text-transparent">
            Allocation
          </span>
        </h2>
        <p className="text-sm text-muted-foreground dark:text-slate-400 leading-relaxed">
          {mode === "register"
            ? "Create your account for verified internship matching and placement."
            : "Sign in for AI-driven internship matching, screening, and allocation."}
        </p>
      </div>

      <div className="space-y-3 pt-1">
        {FEATURES.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3 shadow-2xs transition-colors hover:border-orange-500/30 dark:border-white/[0.08] dark:bg-gradient-to-r dark:from-white/[0.05] dark:to-white/[0.02] dark:backdrop-blur-md dark:hover:border-white/[0.14]"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-orange-600 dark:bg-gradient-to-br dark:from-orange-500/20 dark:to-amber-500/10 dark:text-orange-400">
              <item.icon size={17} />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground dark:text-slate-100">
                {item.title}
              </p>
              <p className="text-xs text-muted-foreground dark:text-slate-400">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
