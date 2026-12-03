"use client";

import { BrainCircuitIcon, PlayIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ROUTES, SCHEME_CODE, SCHEME_NAME } from "@/lib/constants";

export function AdminDashboardHero() {
  return (
    <div className="flex flex-col gap-3.5 pb-4 border-b border-border/60 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1 min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px] leading-tight">
          Admin Overview
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          {SCHEME_NAME} ({SCHEME_CODE}) · Monitor verifications, seat capacity, and AI allocations.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <LinkButton
          href={ROUTES.admin.aiMatchingRun}
          variant="outline"
          size="sm"
          className="h-9 rounded-xl px-3.5 text-xs font-medium"
        >
          <BrainCircuitIcon className="size-3.5 mr-1.5 text-orange-500" />
          <span>AI Matching</span>
        </LinkButton>
        <LinkButton
          href={ROUTES.admin.allocations}
          size="sm"
          className="h-9 rounded-xl bg-orange-500 hover:bg-orange-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors"
        >
          <PlayIcon className="size-3.5 mr-1.5" />
          <span>Run Allocation</span>
        </LinkButton>
      </div>
    </div>
  );
}
