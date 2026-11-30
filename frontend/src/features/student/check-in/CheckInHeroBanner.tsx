"use client";

import { ShieldCheckIcon } from "lucide-react";

export function CheckInHeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 shadow-xl shadow-primary/5 backdrop-blur-md">
      <div className="absolute -right-8 -top-8 size-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-md">
            <ShieldCheckIcon className="size-3.5 text-primary" />
            <span>Tamper-Proof Verification Protocol</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Official Workplace Attendance Verification
          </h2>
          <p className="max-w-2xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Every check-in is cryptographically signed, geofenced, and synced directly with your
            host organization&apos;s HRMS and AICTE/Govt internship portal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            GPS Geofence: Active
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            ⚡ Instant Sync
          </span>
        </div>
      </div>
    </div>
  );
}
