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
}

export function CompanyMetricsGrid({ stats }: { stats: CompanyStats }) {
  const cards = [
    {
      title: "Active Internships",
      value: stats.activeInternships,
      sublabel: "Open for student applications",
      href: ROUTES.company.internships,
      icon: BriefcaseIcon,
      iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      sublabel: "Submitted candidate applications",
      href: ROUTES.company.applications,
      icon: ClipboardListIcon,
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Shortlisted",
      value: stats.shortlistedCount,
      sublabel: "Approved for review",
      href: ROUTES.company.applications,
      icon: UsersIcon,
      iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      title: "Allocated Offers",
      value: stats.allocatedCount,
      sublabel: "Confirmed placements",
      href: ROUTES.company.allocations,
      icon: AwardIcon,
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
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
            className="group rounded-xl border border-border bg-card p-4 shadow-xs transition-all hover:border-orange-500/40"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={cn(
                  "size-9 rounded-lg flex items-center justify-center shrink-0",
                  card.iconBg
                )}
              >
                <Icon className="size-4" />
              </div>
              <ArrowUpRightIcon className="size-4 text-muted-foreground/40 group-hover:text-orange-500 transition-colors" />
            </div>
            <div className="mt-3">
              <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
              <p className="mt-0.5 text-2xl font-semibold text-foreground tabular-nums">
                {card.value}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{card.sublabel}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
