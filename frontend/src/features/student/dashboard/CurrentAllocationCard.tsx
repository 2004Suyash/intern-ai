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
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BriefcaseIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Current Allocation</h3>
          </div>
          <span className="rounded-md bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            {activeAllocation ? "Active" : "Pending"}
          </span>
        </div>

        {activeAllocation ? (
          <div className="mt-4 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold text-foreground text-sm tracking-tight">
                  {activeAllocation.internshipTitle}
                </h4>
                <p className="text-xs font-medium text-orange-500 mt-0.5">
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
                <span className="text-[10px] text-muted-foreground mt-0.5">Match</span>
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
                    <span className="font-semibold text-foreground tabular-nums">{item.value}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted/60 overflow-hidden dark:bg-white/[0.06]">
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
            No active allocation yet.
          </div>
        )}
      </div>

      <div className="mt-5 pt-3 border-t border-border/50">
        {activeAllocation ? (
          <div className="grid grid-cols-2 gap-2">
            <LinkButton
              href={`${ROUTES.student.allocations}/${activeAllocation.id}`}
              variant="outline"
              size="sm"
              className="rounded-xl text-xs font-medium"
            >
              View Details
            </LinkButton>
            <button
              type="button"
              onClick={() => {
                setContactSuccess(true);
                setTimeout(() => setContactSuccess(false), 2500);
              }}
              className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-xs py-2 px-3 hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquareIcon className="size-3.5" />
              <span>{contactSuccess ? "Sent" : "Message"}</span>
            </button>
          </div>
        ) : (
          <LinkButton
            href={ROUTES.student.internships}
            variant="outline"
            size="sm"
            className="w-full rounded-xl text-xs font-medium"
          >
            Browse Internships
          </LinkButton>
        )}
      </div>
    </Card>
  );
}
