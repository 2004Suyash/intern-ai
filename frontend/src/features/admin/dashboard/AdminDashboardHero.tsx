"use client";

import {
  ArrowRightIcon,
  BrainCircuitIcon,
  CheckCircle2Icon,
  PlayIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export function AdminDashboardHero() {
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              National Governance{" "}
              <span className="bg-gradient-to-r from-primary via-orange-400 to-amber-400 bg-clip-text text-transparent">
                Command Center
              </span>
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary shadow-[0_0_10px_var(--theme-glow)]">
              <ShieldCheckIcon className="size-3" />
              SIH25033 Active
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-medium">
            AI-Driven Smart Allocation Engine &amp; National Quota Monitoring Dashboard.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <LinkButton
            href={ROUTES.admin.aiMatchingRun}
            variant="outline"
            size="sm"
            className="rounded-xl border-border/80 dark:border-white/15 dark:bg-white/[0.04] text-xs font-bold gap-1.5"
          >
            <BrainCircuitIcon className="size-3.5 text-primary" />
            <span>AI Matching Engine</span>
          </LinkButton>
          <LinkButton
            href={ROUTES.admin.allocations}
            size="sm"
            className="rounded-xl shadow-[0_0_20px_var(--theme-glow)] bg-gradient-to-r from-primary to-orange-500 hover:scale-105 transition-all text-xs font-bold gap-1.5"
          >
            <PlayIcon className="size-3.5" />
            <span>Run Allocation</span>
          </LinkButton>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-indigo-900/20 p-6 sm:p-8 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.35)]">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 -bottom-20 size-60 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-bold text-primary shadow-[0_0_12px_var(--theme-glow)]">
              <SparklesIcon className="size-3.5 animate-pulse" />
              <span>PM Internship Scheme · Central National Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Fair, Transparent &amp; Automated Quota Placement
            </h2>
            <p className="max-w-xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Equitably allocating high-impact corporate internships across academic disciplines,
              geographical quotas, and verified merit criteria.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <LinkButton
                href={ROUTES.admin.aiMatching}
                size="sm"
                className="rounded-xl bg-primary text-primary-foreground font-bold shadow-[0_0_18px_var(--theme-glow)]"
              >
                <span>Launch AI Allocation Matrix</span>
                <ArrowRightIcon className="size-3.5 ml-1" />
              </LinkButton>
              <LinkButton
                href={ROUTES.admin.fairness}
                variant="outline"
                size="sm"
                className="rounded-xl border-border/80 dark:border-white/15 dark:bg-white/[0.04]"
              >
                <span>Fairness &amp; Bias Audit</span>
              </LinkButton>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-500 dark:text-emerald-400 backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>Matching Matrix Engine Live</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-bold text-blue-400 backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>Seat Quota Constraints Enforced</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-bold text-purple-400 backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>Real-Time Audit Trail Logging</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
