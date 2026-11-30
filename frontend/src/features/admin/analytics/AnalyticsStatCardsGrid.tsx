"use client";

import Link from "next/link";
import {
  ArrowUpRightIcon,
  AwardIcon,
  BarChart3Icon,
  BriefcaseIcon,
  BuildingIcon,
  ClipboardListIcon,
  TargetIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";

interface AnalyticsStatCardsGridProps {
  stats: {
    totalStudents: number;
    totalCompanies: number;
    totalInternships: number;
    totalApplications: number;
    approvedAllocations: number;
  };
  summary: {
    averageMatchScore: number;
    seatUtilization: number;
    allocationRate: number;
  };
}

export function AnalyticsStatCardsGrid({ stats, summary }: AnalyticsStatCardsGridProps) {
  const statCards = [
    {
      title: "Total Registered Students",
      value: stats.totalStudents.toLocaleString(),
      change: "+18.4%",
      icon: UsersIcon,
      color: "from-blue-500 to-indigo-600",
      accent: "#3b82f6",
      href: ROUTES.admin.students,
      spark: "M0,20 Q15,8 30,16 T60,6 T90,14 T120,4",
    },
    {
      title: "Partner Enterprises",
      value: stats.totalCompanies.toLocaleString(),
      change: "+12.1%",
      icon: BuildingIcon,
      color: "from-emerald-500 to-teal-600",
      accent: "#10b981",
      href: ROUTES.admin.companies,
      spark: "M0,18 Q20,12 40,15 T80,8 T100,12 T120,3",
    },
    {
      title: "Active Opportunities",
      value: stats.totalInternships.toLocaleString(),
      change: "+24.8%",
      icon: BriefcaseIcon,
      color: "from-amber-500 to-orange-600",
      accent: "#f59e0b",
      href: ROUTES.admin.internships,
      spark: "M0,22 Q15,18 35,10 T70,12 T100,5 T120,2",
    },
    {
      title: "Scheme Applications",
      value: stats.totalApplications.toLocaleString(),
      change: "+31.2%",
      icon: ClipboardListIcon,
      color: "from-purple-500 to-pink-600",
      accent: "#a855f7",
      href: ROUTES.admin.applications,
      spark: "M0,24 Q25,14 50,16 T80,6 T105,10 T120,2",
    },
    {
      title: "Confirmed Allocations",
      value: stats.approvedAllocations.toLocaleString(),
      change: "+9.5%",
      icon: AwardIcon,
      color: "from-cyan-500 to-blue-600",
      accent: "#06b6d4",
      href: ROUTES.admin.allocations,
      spark: "M0,16 Q20,20 40,12 T75,9 T100,4 T120,1",
    },
    {
      title: "AI Match Precision",
      value: `${summary.averageMatchScore.toFixed(1)}%`,
      change: "+4.2%",
      icon: TargetIcon,
      color: "from-rose-500 to-pink-600",
      accent: "#f43f5e",
      href: ROUTES.admin.aiMatchingResults,
      spark: "M0,14 Q30,6 60,10 T90,4 T120,2",
    },
    {
      title: "Capacity Utilization",
      value: `${summary.seatUtilization}%`,
      change: "+15.0%",
      icon: TrendingUpIcon,
      color: "from-teal-500 to-emerald-600",
      accent: "#14b8a6",
      href: ROUTES.admin.capacity,
      spark: "M0,20 Q20,10 50,14 T85,6 T120,3",
    },
    {
      title: "Allocation Efficiency",
      value: `${summary.allocationRate}%`,
      change: "+7.8%",
      icon: BarChart3Icon,
      color: "from-violet-500 to-purple-600",
      accent: "#8b5cf6",
      href: ROUTES.admin.fairness,
      spark: "M0,18 Q25,12 50,15 T80,5 T120,2",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Link
            key={stat.title}
            href={stat.href}
            className="group relative overflow-hidden rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/10"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{stat.title}</p>
                <p className="mt-2 text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="inline-flex items-center text-[11px] font-semibold text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                    <ArrowUpRightIcon className="mr-0.5 h-3 w-3" />
                    {stat.change}
                  </span>
                  <span className="text-[11px] text-muted-foreground">vs last cycle</span>
                </div>
              </div>

              <div
                className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-md group-hover:scale-110 transition-transform`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <svg className="w-full h-8 overflow-visible" viewBox="0 0 120 25">
                <path
                  d={stat.spark}
                  fill="none"
                  stroke={stat.accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <circle cx="120" cy="2" r="3.5" fill={stat.accent} />
              </svg>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
