"use client";

import Link from "next/link";
import { ArrowRightIcon, AwardIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import type { Allocation } from "@/types/allocation";

export function AllocatedCandidatesCard({ allocations }: { allocations: Allocation[] }) {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <AwardIcon className="size-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-foreground">Approved &amp; Allocated</h3>
        </div>
        <Link
          href={ROUTES.company.allocations}
          className="text-xs font-medium text-orange-500 hover:underline flex items-center gap-0.5"
        >
          <span>View All ({allocations.length})</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-2.5">
        {allocations.length === 0 ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            No candidates approved yet. Review pending applications to issue offers.
          </div>
        ) : (
          allocations.slice(0, 4).map((alloc) => (
            <div
              key={alloc.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5 hover:border-orange-500/40 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <AwardIcon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs sm:text-sm text-foreground truncate">
                    {alloc.studentName}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {alloc.internshipTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {alloc.matchScore}% Match
                </span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                  Approved
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
