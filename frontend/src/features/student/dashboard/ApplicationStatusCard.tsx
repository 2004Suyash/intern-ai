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
    { label: "Allocated", count: statusCounts.allocated, dotClass: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" },
    { label: "Shortlisted", count: statusCounts.shortlisted, dotClass: "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" },
    { label: "In Review", count: statusCounts.inReview, dotClass: "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" },
    { label: "Rejected", count: statusCounts.rejected, dotClass: "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" },
  ];

  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <ClipboardCheckIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Application Status Overview</h3>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-around gap-6">
          <div className="relative size-36 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="12"
                className="text-muted/40 dark:text-white/[0.04]"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#10b981"
                strokeWidth="12"
                strokeDasharray="251.2"
                strokeDashoffset="200"
                strokeLinecap="round"
                className="transition-all duration-700 hover:opacity-90"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#3b82f6"
                strokeWidth="12"
                strokeDasharray="251.2"
                strokeDashoffset="210"
                transform="rotate(60 50 50)"
                strokeLinecap="round"
                className="transition-all duration-700 hover:opacity-90"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#a855f7"
                strokeWidth="12"
                strokeDasharray="251.2"
                strokeDashoffset="180"
                transform="rotate(130 50 50)"
                strokeLinecap="round"
                className="transition-all duration-700 hover:opacity-90"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black text-foreground tabular-nums">
                {statusCounts.total}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
                Total
              </span>
            </div>
          </div>

          <div className="space-y-2.5 w-full max-w-[160px]">
            {legendItems.map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`size-2.5 rounded-full ${item.dotClass}`} />
                  <span className="text-muted-foreground font-medium">{item.label}</span>
                </div>
                <span className="font-bold text-foreground">({item.count})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/10 text-center">
        <Link
          href={ROUTES.student.applications}
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Manage All Applications</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
