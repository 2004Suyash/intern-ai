"use client";

import Link from "next/link";
import { ArrowRightIcon, AwardIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";
import type { Allocation } from "@/types/allocation";

export function AllocatedCandidatesCard({ allocations }: { allocations: Allocation[] }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <AwardIcon className="size-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Allocated Candidates</h3>
        </div>
        <Link
          href={ROUTES.company.allocations}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
        >
          <span>View All</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {allocations.length === 0 ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            No students allocated yet. Matching engine will run allocations soon.
          </div>
        ) : (
          allocations.slice(0, 4).map((alloc) => (
            <div
              key={alloc.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5 hover:border-primary/40 hover:bg-muted/40 transition-all dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-9 rounded-xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                  <AwardIcon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-foreground truncate">{alloc.studentName}</p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {alloc.internshipTitle} · Reporting: Active
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-emerald-500 font-mono">{alloc.matchScore}%</span>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-500 dark:text-emerald-400">
                  Confirmed
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
