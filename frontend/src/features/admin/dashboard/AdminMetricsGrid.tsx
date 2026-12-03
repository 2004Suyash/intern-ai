"use client";

import Link from "next/link";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BriefcaseIcon,
  BuildingIcon,
  GraduationCapIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface AdminStats {
  totalStudents: number;
  verifiedStudents: number;
  pendingStudents: number;
  totalCompanies: number;
  verifiedCompanies: number;
  pendingCompanies: number;
  totalInternships: number;
  activeInternships: number;
  totalApplications: number;
  totalSeats: number;
  approvedAllocations: number;
  pendingAllocations: number;
  allocationRate: number;
}

export function AdminMetricsGrid({ stats }: { stats: AdminStats }) {
  const cards = [
    {
      title: "Students",
      value: stats.totalStudents,
      sublabel: `${stats.verifiedStudents} verified · ${stats.pendingStudents} pending`,
      href: ROUTES.admin.students,
      icon: GraduationCapIcon,
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      barColor: "bg-blue-500",
      pct:
        stats.totalStudents > 0
          ? Math.round((stats.verifiedStudents / stats.totalStudents) * 100)
          : 0,
    },
    {
      title: "Partner Companies",
      value: stats.totalCompanies,
      sublabel: `${stats.verifiedCompanies} verified · ${stats.pendingCompanies} pending`,
      href: ROUTES.admin.companies,
      icon: BuildingIcon,
      iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      barColor: "bg-orange-500",
      pct:
        stats.totalCompanies > 0
          ? Math.round((stats.verifiedCompanies / stats.totalCompanies) * 100)
          : 0,
    },
    {
      title: "Internship Postings",
      value: stats.totalInternships,
      sublabel: `${stats.activeInternships} active · ${stats.totalSeats} total seats`,
      href: ROUTES.admin.internships,
      icon: BriefcaseIcon,
      iconBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      barColor: "bg-purple-500",
      pct:
        stats.totalInternships > 0
          ? Math.round((stats.activeInternships / stats.totalInternships) * 100)
          : 0,
    },
    {
      title: "Allocation Fulfillment",
      value: `${stats.allocationRate}%`,
      sublabel: `${stats.approvedAllocations} confirmed · ${stats.pendingAllocations} pending`,
      href: ROUTES.admin.allocations,
      icon: AwardIcon,
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      barColor: "bg-emerald-500",
      pct: Math.min(100, Math.max(0, stats.allocationRate)),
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
                <p className="mt-0.5 text-[11px] text-muted-foreground truncate">
                  {card.sublabel}
                </p>
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full rounded-full bg-muted overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-500", card.barColor)}
                style={{ width: `${card.pct}%` }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
