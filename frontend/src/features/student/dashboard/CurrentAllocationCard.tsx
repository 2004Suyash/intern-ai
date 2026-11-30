"use client";

import { useState } from "react";
import { BriefcaseIcon, CalendarIcon, MapPinIcon, MessageSquareIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { formatDate } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import type { Allocation } from "@/types/allocation";

export function CurrentAllocationCard({ activeAllocation }: { activeAllocation?: Allocation | null }) {
  const [contactSuccess, setContactSuccess] = useState(false);

  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <BriefcaseIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Current Allocation</h3>
          </div>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500 dark:text-emerald-400">
            Allocated
          </span>
        </div>

        {activeAllocation ? (
          <div className="mt-4 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-extrabold text-foreground text-base tracking-tight">
                  {activeAllocation.internshipTitle}
                </h4>
                <p className="text-xs font-semibold text-primary mt-0.5">
                  {activeAllocation.companyName}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPinIcon className="size-3 text-muted-foreground" />
                    {activeAllocation.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="size-3 text-muted-foreground" />
                    {formatDate(activeAllocation.startDate)} – {formatDate(activeAllocation.endDate)}
                  </span>
                </div>
              </div>
              <div className="shrink-0 flex flex-col items-center">
                <ScoreCircle score={activeAllocation.matchScore} size="sm" />
                <span className="text-[10px] font-mono text-muted-foreground mt-0.5">Match</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                { label: "Skill Match", value: activeAllocation.scoreBreakdown.skillMatch },
                { label: "Qualification", value: activeAllocation.scoreBreakdown.qualification },
                { label: "Location", value: activeAllocation.scoreBreakdown.location },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-bold text-foreground">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted/60 overflow-hidden dark:bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-muted-foreground">
            No active allocation yet. Continue applying!
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 pt-3 border-t border-border/50 dark:border-white/10">
        <LinkButton
          href={
            activeAllocation
              ? `${ROUTES.student.allocations}/${activeAllocation.id}`
              : ROUTES.student.internships
          }
          variant="outline"
          size="sm"
          className="rounded-xl text-xs font-bold"
        >
          View Full Details
        </LinkButton>
        <button
          type="button"
          onClick={() => {
            setContactSuccess(true);
            setTimeout(() => setContactSuccess(false), 2500);
          }}
          className="rounded-xl bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-xs py-2 px-3 shadow-[0_0_12px_var(--theme-glow)] transition-all hover:scale-[1.02] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <MessageSquareIcon className="size-3.5" />
          <span>{contactSuccess ? "Message Sent!" : "Contact Supervisor"}</span>
        </button>
      </div>
    </Card>
  );
}
