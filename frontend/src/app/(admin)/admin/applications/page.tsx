"use client";

import { useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { StatusBadge } from "@/components/common/StatusBadge";
import { DataTable, type Column } from "@/components/common/DataTable";
import { LinkButton } from "@/components/ui/button";
import { useAdmin } from "@/hooks/useAdmin";
import { formatDate } from "@/lib/formatters";
import type { Application } from "@/types/application";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_TABS = ["All", "Applied", "Shortlisted", "Allocated", "Rejected"] as const;

export default function AdminApplicationsPage() {
  const { applications } = useAdmin();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const counts = {
    All: applications.length,
    Applied: applications.filter((a) => a.status === "Applied").length,
    Shortlisted: applications.filter((a) => a.status === "Shortlisted").length,
    Allocated: applications.filter((a) => a.status === "Allocated").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  const filtered = applications.filter((a) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      a.studentName.toLowerCase().includes(q) ||
      a.internshipTitle.toLowerCase().includes(q) ||
      a.companyName.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: Column<Application>[] = [
    {
      key: "student",
      header: "Candidate",
      cell: (a) => (
        <div className="flex items-center gap-2.5 max-w-[200px]">
          <div className="flex size-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold text-xs shrink-0">
            {a.studentName.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{a.studentName}</p>
            <p className="text-[11px] text-muted-foreground font-mono truncate">
              {a.studentId}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "internship",
      header: "Role & Company",
      cell: (a) => (
        <div className="max-w-[230px]">
          <p className="text-xs font-medium text-foreground truncate">{a.internshipTitle}</p>
          <p className="text-[11px] text-muted-foreground truncate">{a.companyName}</p>
        </div>
      ),
    },
    {
      key: "score",
      header: "Match Score",
      cell: (a) => (
        <div className="flex items-center gap-2">
          <div className="w-16 bg-muted rounded-full h-1.5 overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full",
                a.matchScore >= 80
                  ? "bg-emerald-500"
                  : a.matchScore >= 60
                  ? "bg-amber-500"
                  : "bg-rose-500"
              )}
              style={{ width: `${a.matchScore}%` }}
            />
          </div>
          <span className="text-xs font-semibold tabular-nums">{a.matchScore}%</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (a) => <StatusBadge status={a.status} />,
    },
    {
      key: "applied",
      header: "Submitted",
      className: "hidden md:table-cell",
      cell: (a) => (
        <span className="text-xs text-muted-foreground tabular-nums">
          {formatDate(a.appliedAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (a) => (
        <div className="flex justify-end">
          <LinkButton
            href={`${ROUTES.admin.applications}/${a.id}`}
            variant="ghost"
            size="sm"
            className="h-7 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Review
          </LinkButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5 pb-12">
      <PageHeader
        title="Applications"
        description={`${applications.length} submissions · ${counts.Shortlisted} shortlisted · ${counts.Allocated} allocated`}
      />

      <div className="rounded-2xl border border-border/80 bg-card shadow-sm overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border/70 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border/70 bg-muted/40 p-1 w-fit">
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    active
                      ? "bg-background text-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{tab}</span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 text-[10px] tabular-nums",
                      active
                        ? "bg-orange-500/10 text-orange-600 dark:text-orange-400"
                        : "text-muted-foreground/80"
                    )}
                  >
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search candidate, role, or company..."
            className="w-full lg:w-72"
          />
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(a) => a.id}
          emptyTitle="No applications match current filters"
          className="border-0 rounded-none bg-transparent"
        />
      </div>
    </div>
  );
}
