"use client";

import { ArrowRightIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

interface StudentDashboardHeroProps {
  fullName: string;
}

export function StudentDashboardHero({ fullName }: StudentDashboardHeroProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/60 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08]">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Welcome back, {fullName}
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          Track your applications, recommendations, and profile readiness.
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <LinkButton
          href={ROUTES.student.recommendations}
          variant="outline"
          size="sm"
          className="rounded-xl border-border/80 dark:border-white/[0.12] dark:bg-white/[0.03] text-xs font-medium"
        >
          Recommendations
        </LinkButton>
        <LinkButton
          href={ROUTES.student.internships}
          size="sm"
          className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:brightness-110 text-xs font-semibold shadow-xs"
        >
          <span>Browse Internships</span>
          <ArrowRightIcon className="size-3.5 ml-1" />
        </LinkButton>
      </div>
    </div>
  );
}
