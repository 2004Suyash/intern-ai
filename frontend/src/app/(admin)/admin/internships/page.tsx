"use client";

import { useState } from "react";
import { ClockIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { StatusBadge } from "@/components/common/StatusBadge";
import { DataTable, type Column } from "@/components/common/DataTable";
import { FilterBar } from "@/components/common/FilterBar";
import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin } from "@/hooks/useAdmin";
import { formatStipendRange } from "@/lib/formatters";
import type { Internship } from "@/types/internship";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_TABS = ["All", "Active", "Pending", "Closed"] as const;

export default function AdminInternshipsPage() {
  const { internships } = useAdmin();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [workMode, setWorkMode] = useState<string>("all");

  const counts = {
    All: internships.length,
    Active: internships.filter((i) => i.status === "Active").length,
    Pending: internships.filter((i) => i.status === "Pending").length,
    Closed: internships.filter((i) => i.status === "Closed").length,
  };
  const totalSeats = internships.reduce((acc, i) => acc + (i.seats || 0), 0);

  const filtered = internships.filter((i) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      i.title.toLowerCase().includes(q) ||
      i.companyName.toLowerCase().includes(q) ||
      i.sector.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || i.status === statusFilter;
    const matchMode = workMode === "all" || i.workMode === workMode;
    return matchSearch && matchStatus && matchMode;
  });

  const columns: Column<Internship>[] = [
    {
      key: "title",
      header: "Internship",
      cell: (i) => (
        <div className="flex items-center gap-2.5 max-w-[230px]">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold text-xs shrink-0">
            {i.companyName.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{i.title}</p>
            <p className="text-[11px] text-muted-foreground truncate">{i.companyName}</p>
          </div>
        </div>
      ),
    },
    {
      key: "sector",
      header: "Sector",
      className: "hidden lg:table-cell",
      cell: (i) => (
        <span className="inline-flex max-w-[150px] truncate rounded-md border border-border/80 bg-muted/40 px-2 py-0.5 text-xs font-medium text-foreground">
          {i.sector}
        </span>
      ),
    },
    {
      key: "stipend",
      header: "Stipend",
      cell: (i) => (
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
          {formatStipendRange(i.stipendMin, i.stipendMax)}
        </span>
      ),
    },
    {
      key: "seats",
      header: "Seats",
      cell: (i) => {
        const fillPct = Math.round(((i.seats - i.availableSeats) / (i.seats || 1)) * 100);
        return (
          <div className="space-y-1">
            <span className="text-xs font-medium text-foreground tabular-nums">
              {i.availableSeats} / {i.seats} open
            </span>
            <div className="w-16 bg-muted rounded-full h-1.5 overflow-hidden">
              <div className="h-full bg-orange-500 rounded-full" style={{ width: `${fillPct}%` }} />
            </div>
          </div>
        );
      },
    },
    {
      key: "mode",
      header: "Mode",
      className: "hidden md:table-cell",
      cell: (i) => (
        <Badge
          variant="outline"
          className={cn(
            "text-[11px] font-medium",
            i.workMode === "Remote"
              ? "border-purple-500/30 text-purple-600 dark:text-purple-400 bg-purple-500/10"
              : i.workMode === "Hybrid"
              ? "border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/10"
              : "border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/10"
          )}
        >
          {i.workMode}
        </Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (i) => <StatusBadge status={i.status} />,
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (i) => (
        <div className="flex justify-end gap-1.5">
          <LinkButton
            href={`${ROUTES.admin.internships}/${i.id}`}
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
        title="Internships"
        description={`${internships.length} postings · ${counts.Active} active · ${totalSeats} total seats`}
      >
        <LinkButton
          href={ROUTES.admin.internshipsPending}
          variant="outline"
          size="sm"
          className="h-9 rounded-xl px-3.5 text-xs font-medium"
        >
          <ClockIcon className="size-3.5 mr-1.5 text-orange-500" />
          <span>Pending Queue</span>
          {counts.Pending > 0 && (
            <span className="ml-1.5 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
              {counts.Pending}
            </span>
          )}
        </LinkButton>
      </PageHeader>

      <div className="rounded-2xl border border-border/80 bg-card shadow-sm overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border/70 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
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

            <FilterBar
              filters={[
                {
                  key: "workMode",
                  placeholder: "All Modes",
                  options: [
                    { label: "Remote", value: "Remote" },
                    { label: "Hybrid", value: "Hybrid" },
                    { label: "On-site", value: "On-site" },
                  ],
                },
              ]}
              values={{ workMode }}
              onChange={(_, val) => setWorkMode(val)}
              onClear={() => setWorkMode("all")}
            />
          </div>

          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by title, company, or sector..."
            className="w-full xl:w-72"
          />
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(i) => i.id}
          emptyTitle="No internships match current filters"
          className="border-0 rounded-none bg-transparent"
        />
      </div>
    </div>
  );
}
