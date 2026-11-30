"use client";

import { ArrowRightIcon, CheckCircle2Icon, SparklesIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

interface StudentDashboardHeroProps {
  fullName: string;
}

export function StudentDashboardHero({ fullName }: StudentDashboardHeroProps) {
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-primary via-orange-400 to-amber-400 bg-clip-text text-transparent">
              {fullName}
            </span>{" "}
            👋
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-medium">
            Continue your internship journey and build your career today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LinkButton
            href={ROUTES.student.internships}
            className="rounded-xl shadow-[0_0_20px_var(--theme-glow)] bg-gradient-to-r from-primary to-orange-500 hover:scale-105 transition-all text-xs font-bold"
          >
            <span>Browse Internships</span>
            <ArrowRightIcon className="size-3.5 ml-1" />
          </LinkButton>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-purple-900/20 p-6 sm:p-8 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.35)]">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 -bottom-20 size-60 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-bold text-primary shadow-[0_0_12px_var(--theme-glow)]">
              <SparklesIcon className="size-3.5 animate-pulse" />
              <span>AI-Powered Internship Matching</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
              Launch Your Dream Career with Precision AI
            </h2>
            <p className="max-w-xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Get personalized internship recommendations, track your real-time progress and build a
              successful corporate career with InternAI.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <LinkButton
                href={ROUTES.student.internships}
                size="sm"
                className="rounded-xl bg-primary text-primary-foreground font-bold shadow-[0_0_18px_var(--theme-glow)]"
              >
                <span>Browse Internships</span>
                <ArrowRightIcon className="size-3.5 ml-1" />
              </LinkButton>
              <LinkButton
                href={ROUTES.student.recommendations}
                variant="outline"
                size="sm"
                className="rounded-xl border-border/80 dark:border-white/15 dark:bg-white/[0.04]"
              >
                <span>View Recommendations</span>
              </LinkButton>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-500 dark:text-emerald-400 backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>AI Smart Match Engine</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>Skill Gap Analysis Twin</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-bold text-purple-400 backdrop-blur-md shadow-sm w-fit">
              <CheckCircle2Icon className="size-4 shrink-0" />
              <span>Real-Time Quota Allocation</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
