"use client";

import Link from "next/link";
import {
  AwardIcon,
  BriefcaseIcon,
  BuildingIcon,
  ClipboardListIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { SparklineStatCard } from "@/components/common/SparklineStatCard";
import { ROUTES } from "@/lib/constants";

interface AdminStats {
  totalStudents: number;
  totalCompanies: number;
  totalInternships: number;
  totalApplications: number;
  totalSeats: number;
  approvedAllocations: number;
  pendingAllocations: number;
  allocationRate: number;
}

export function AdminMetricsGrid({ stats }: { stats: AdminStats }) {
  const secondaryStats = [
    {
      label: "Total Capacity (Seats)",
      value: stats.totalSeats,
      href: ROUTES.admin.capacity,
      icon: UsersIcon,
      iconClass: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
      valueClass: "text-foreground",
    },
    {
      label: "Confirmed Allocations",
      value: stats.approvedAllocations,
      href: ROUTES.admin.allocations,
      icon: AwardIcon,
      iconClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
      valueClass: "text-foreground",
    },
    {
      label: "Pending Allocations",
      value: stats.pendingAllocations,
      href: ROUTES.admin.allocations,
      icon: TrendingUpIcon,
      iconClass: "bg-amber-500/15 text-amber-400 border-amber-500/25",
      valueClass: "text-foreground",
    },
    {
      label: "Fulfillment Rate",
      value: `${stats.allocationRate}%`,
      href: ROUTES.admin.analytics,
      icon: ShieldCheckIcon,
      iconClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
      valueClass: "text-emerald-500",
    },
  ];

  return (
    <>
      <div>
        <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Core Stakeholder Metrics
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SparklineStatCard
            title="Total Students"
            value={stats.totalStudents}
            trendText="↑ Registered"
            href={ROUTES.admin.students}
            icon={GraduationCapIcon}
            iconContainerClass="bg-blue-500/15 text-blue-400 border-blue-500/25"
            strokeClass="stroke-blue-400"
            sparklinePath="M 0 25 Q 25 15, 60 12 T 100 4"
          />
          <SparklineStatCard
            title="Partner Companies"
            value={stats.totalCompanies}
            trendText="↑ Verified"
            href={ROUTES.admin.companies}
            icon={BuildingIcon}
            iconContainerClass="bg-primary/15 text-primary border-primary/25 shadow-[0_0_12px_var(--theme-glow)]"
            strokeClass="stroke-orange-400"
            sparklinePath="M 0 28 Q 30 20, 60 15 T 100 6"
          />
          <SparklineStatCard
            title="Total Postings"
            value={stats.totalInternships}
            trendText="↑ Published"
            href={ROUTES.admin.internships}
            icon={BriefcaseIcon}
            iconContainerClass="bg-purple-500/15 text-purple-400 border-purple-500/25"
            strokeClass="stroke-purple-400"
            sparklinePath="M 0 26 Q 35 18, 70 10 T 100 3"
          />
          <SparklineStatCard
            title="Total Applications"
            value={stats.totalApplications}
            trendText="↑ Processed"
            href={ROUTES.admin.applications}
            icon={ClipboardListIcon}
            iconContainerClass="bg-amber-500/15 text-amber-400 border-amber-500/25"
            strokeClass="stroke-amber-400"
            sparklinePath="M 0 30 Q 30 22, 60 12 T 100 2"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {secondaryStats.map(({ label, value, href, icon: Icon, iconClass, valueClass }) => (
          <Link key={label} href={href} className="block group">
            <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-[0_8px_30px_var(--theme-glow)] hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
                    {label}
                  </p>
                  <p className={`mt-2 text-3xl font-black tabular-nums tracking-tight ${valueClass}`}>
                    {value}
                  </p>
                </div>
                <div className={`flex size-11 items-center justify-center rounded-2xl border ${iconClass}`}>
                  <Icon className="size-5" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
