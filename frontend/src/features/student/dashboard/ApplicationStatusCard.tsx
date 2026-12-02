"use client";

import Link from "next/link";
import { ArrowRightIcon, ClipboardCheckIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface StatusCounts {
  allocated: number;
  shortlisted: number;
  inReview: number;
  rejected: number;
  total: number;
}

export function ApplicationStatusCard({ statusCounts }: { statusCounts: StatusCounts }) {
  const legendItems = [
    { label: "Allocated", count: statusCounts.allocated, dotClass: "bg-emerald-500" },
    { label: "Shortlisted", count: statusCounts.shortlisted, dotClass: "bg-blue-500" },
    { label: "In Review", count: statusCounts.inReview, dotClass: "bg-orange-500" },
    { label: "Rejected", count: statusCounts.rejected, dotClass: "bg-slate-400" },
  ];

  return (
    <Card className="rounded-2xl border border-border/80 bg-card/90 p-5 shadow-xs flex flex-col justify-between dark:border-white/[0.08] dark:bg-[#0d1220]">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <ClipboardCheckIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Application Status</h3>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-around gap-5">
          <div className="relative size-32 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="11"
                className="text-muted/40 dark:text-white/[0.05]"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#10b981"
                strokeWidth="11"
                strokeDasharray="251.2"
                strokeDashoffset="200"
                strokeLinecap="round"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#3b82f6"
                strokeWidth="11"
                strokeDasharray="251.2"
                strokeDashoffset="210"
                transform="rotate(60 50 50)"
                strokeLinecap="round"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#f97316"
                strokeWidth="11"
                strokeDasharray="251.2"
                strokeDashoffset="180"
                transform="rotate(130 50 50)"
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-bold text-foreground tabular-nums">
                {statusCounts.total}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Total
              </span>
            </div>
          </div>

          <div className="space-y-2.5 w-full max-w-[155px]">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${item.dotClass}`} />
                  <span className="text-muted-foreground">{item.label}</span>
                </div>
                <span className="font-semibold text-foreground tabular-nums">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/[0.08] text-center">
        <Link
          href={ROUTES.student.applications}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>View Applications</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
