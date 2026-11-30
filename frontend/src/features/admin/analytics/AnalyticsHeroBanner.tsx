"use client";

import Link from "next/link";
import {
  ActivityIcon,
  DownloadIcon,
  Globe2Icon,
  RefreshCwIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";

export function AnalyticsHeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-[#0c1222] via-[#0f172a] to-[#1e1338] p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl">
      <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-primary/20 via-purple-500/15 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Real-Time National Telemetry &amp; Analytics
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Executive{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Intelligence
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed font-normal">
            Continuous live monitoring of the Prime Minister’s Internship Scheme. Track applicant
            velocity, AI matching accuracy, affirmative action fulfillment, and cross-state
            employment distribution.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold backdrop-blur-md transition-all shadow-sm active:scale-95"
          >
            <RefreshCwIcon className="h-3.5 w-3.5" />
            Sync Stream
          </button>
          <Link
            href={ROUTES.admin.reports}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary via-indigo-600 to-purple-600 hover:from-primary/90 hover:to-purple-700 text-white text-xs font-semibold shadow-lg shadow-primary/25 transition-all active:scale-95"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Export PDF Report
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <ShieldCheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>
            Telemetry Pipeline: <strong className="text-emerald-400 font-semibold">100% Synced</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <ZapIcon className="h-4 w-4 text-amber-400 shrink-0" />
          <span>
            AI Matching Engine:{" "}
            <strong className="text-amber-400 font-semibold">Gale-Shapley v4.2</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <ActivityIcon className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>
            Throughput: <strong className="text-cyan-400 font-semibold">1,420 ev/sec</strong>
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <Globe2Icon className="h-4 w-4 text-purple-400 shrink-0" />
          <span>
            Coverage: <strong className="text-purple-400 font-semibold">36 States &amp; UTs</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
