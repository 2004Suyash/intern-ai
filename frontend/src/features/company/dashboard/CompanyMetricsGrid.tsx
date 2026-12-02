"use client";

import Link from "next/link";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  ClipboardListIcon,
  UsersIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CompanyStats {
  activeInternships: number;
  totalApplications: number;
  shortlistedCount: number;
  allocatedCount: number;
  availableSeats?: number;
}

export function CompanyMetricsGrid({ stats }: { stats: CompanyStats }) {
  const cards = [
    {
      title: "Active Internships",
      value: stats.activeInternships,
      sublabel:
        stats.availableSeats !== undefined
          ? `${stats.availableSeats} open seats across roles`
          : "Open for applications",
      href: ROUTES.company.internships,
      icon: BriefcaseIcon,
      iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      barColor: "bg-orange-500",
      pct: Math.min(100, Math.max(10, stats.activeInternships * 25)),
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      sublabel: "Candidate submissions received",
      href: ROUTES.company.applications,
      icon: ClipboardListIcon,
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      barColor: "bg-blue-500",
      pct: Math.min(100, Math.max(8, stats.totalApplications * 20)),
    },
    {
      title: "Shortlisted",
      value: stats.shortlistedCount,
      sublabel: "Candidates in review",
      href: ROUTES.company.applications,
      icon: UsersIcon,
      iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      barColor: "bg-amber-500",
      pct:
        stats.totalApplications > 0
          ? Math.round((stats.shortlistedCount / stats.totalApplications) * 100)
          : 0,
    },
    {
      title: "Allocated Offers",
      value: stats.allocatedCount,
      sublabel: "Approved & confirmed offers",
      href: ROUTES.company.allocations,
      icon: AwardIcon,
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      barColor: "bg-emerald-500",
      pct:
        stats.totalApplications > 0
          ? Math.round((stats.allocatedCount / stats.totalApplications) * 100)
          : 0,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.title}
            href={card.href}
            className="group rounded-2xl border border-border/80 bg-card p-4 shadow-sm transition-all hover:border-orange-500/40 hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  className={cn(
                    "size-9 rounded-xl flex items-center justify-center shrink-0",
                    card.iconBg
                  )}
                >
                  <Icon className="size-4" />
                </div>
                <ArrowUpRightIcon className="size-4 text-muted-foreground/40 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="mt-3">
                <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight text-foreground tabular-nums">
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground truncate">{card.sublabel}</p>
              </div>
            </div>

            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all duration-500", card.barColor)}
                style={{ width: `${Math.max(4, Math.min(100, card.pct))}%` }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
