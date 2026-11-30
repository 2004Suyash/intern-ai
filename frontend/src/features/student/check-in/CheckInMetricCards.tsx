"use client";

import { CheckCircle2Icon, ClockIcon, ScanLineIcon } from "lucide-react";

interface CheckInMetricCardsProps {
  checkedIn: number;
  pending: number;
  total: number;
  statusFilter: string;
  onFilterChange: (next: string) => void;
}

export function CheckInMetricCards({
  checkedIn,
  pending,
  total,
  statusFilter,
  onFilterChange,
}: CheckInMetricCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div
        onClick={() => onFilterChange(statusFilter === "CheckedIn" ? "all" : "CheckedIn")}
        className={`group cursor-pointer relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 backdrop-blur-md ${
          statusFilter === "CheckedIn"
            ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10"
            : "border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#0e1322]/85 hover:border-emerald-500/50 hover:shadow-md"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Checked In
          </span>
          <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2Icon className="size-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <div className="text-3xl font-bold tracking-tight text-foreground">{checkedIn}</div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
            ↑ 100% Verified
          </span>
        </div>
        <div className="mt-3 h-8 w-full">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M 0 20 Q 25 18 50 10 T 100 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="text-emerald-500"
            />
          </svg>
        </div>
      </div>

      <div
        onClick={() => onFilterChange(statusFilter === "Pending" ? "all" : "Pending")}
        className={`group cursor-pointer relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 backdrop-blur-md ${
          statusFilter === "Pending"
            ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10"
            : "border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#0e1322]/85 hover:border-amber-500/50 hover:shadow-md"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pending Review
          </span>
          <div className="flex size-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <ClockIcon className="size-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <div className="text-3xl font-bold tracking-tight text-foreground">{pending}</div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
            — All Clear
          </span>
        </div>
        <div className="mt-3 h-8 w-full">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M 0 14 Q 30 14 60 14 T 100 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="text-amber-500/50"
            />
          </svg>
        </div>
      </div>

      <div
        onClick={() => onFilterChange("all")}
        className={`group cursor-pointer relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 backdrop-blur-md ${
          statusFilter === "all"
            ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
            : "border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#0e1322]/85 hover:border-primary/50 hover:shadow-md"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Total Sessions
          </span>
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/30">
            <ScanLineIcon className="size-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <div className="text-3xl font-bold tracking-tight text-foreground">{total}</div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
            ✓ 1 Active Cycle
          </span>
        </div>
        <div className="mt-3 h-8 w-full">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M 0 22 Q 35 15 70 8 T 100 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="text-primary"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
