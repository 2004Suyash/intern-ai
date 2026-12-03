"use client";

import { useState } from "react";
import { ShieldCheckIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { StatusBadge } from "@/components/common/StatusBadge";
import { DataTable, type Column } from "@/components/common/DataTable";
import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAdmin } from "@/hooks/useAdmin";
import { formatDate } from "@/lib/formatters";
import type { Company } from "@/types/company";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_TABS = ["All", "Verified", "Pending", "Rejected"] as const;

export default function AdminCompaniesPage() {
  const { companies } = useAdmin();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const counts = {
    All: companies.length,
    Verified: companies.filter((c) => c.verificationStatus === "Verified").length,
    Pending: companies.filter((c) => c.verificationStatus === "Pending").length,
    Rejected: companies.filter((c) => c.verificationStatus === "Rejected").length,
  };

  const filtered = companies.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      c.companyName.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.sector.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || c.verificationStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: Column<Company>[] = [
    {
      key: "name",
      header: "Company",
      cell: (c) => (
        <div className="flex items-center gap-2.5 max-w-[220px]">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold text-xs shrink-0">
            {c.companyName?.slice(0, 2).toUpperCase() || "CP"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{c.companyName}</p>
            <p className="text-[11px] text-muted-foreground truncate">{c.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "sector",
      header: "Sector",
      cell: (c) => (
        <span className="inline-flex max-w-[160px] truncate rounded-md border border-border/80 bg-muted/40 px-2 py-0.5 text-xs font-medium text-foreground">
          {c.sector}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      className: "hidden md:table-cell",
      cell: (c) => (
        <span className="block max-w-[150px] truncate text-xs text-muted-foreground">
          {c.city}, {c.state}
        </span>
      ),
    },
    {
      key: "internships",
      header: "Openings",
      cell: (c) => (
        <span className="text-xs text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{c.activeInternships}</span> /{" "}
          {c.totalInternships} active
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (c) => (
        <div className="flex items-center gap-1.5">
          <StatusBadge status={c.verificationStatus} />
          {!c.isActive && (
            <Badge variant="outline" className="text-[10px] text-rose-600 dark:text-rose-400">
              Suspended
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "joined",
      header: "Onboarded",
      className: "hidden xl:table-cell",
      cell: (c) => (
        <span className="text-xs text-muted-foreground tabular-nums">
          {formatDate(c.createdAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (c) => (
        <div className="flex justify-end">
          <LinkButton
            href={`${ROUTES.admin.companies}/${c.id}`}
            size="sm"
            variant="ghost"
            className="h-7 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            View
          </LinkButton>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5 pb-12">
      <PageHeader
        title="Companies"
        description={`${companies.length} partner organizations · ${counts.Verified} verified · ${counts.Pending} pending approval`}
      >
        <LinkButton
          href={ROUTES.admin.companyVerification}
          variant="outline"
          size="sm"
          className="h-9 rounded-xl px-3.5 text-xs font-medium"
        >
          <ShieldCheckIcon className="size-3.5 mr-1.5 text-orange-500" />
          <span>Verification Queue</span>
          {counts.Pending > 0 && (
            <span className="ml-1.5 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
              {counts.Pending}
            </span>
          )}
        </LinkButton>
      </PageHeader>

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
            placeholder="Search by company, email, or sector..."
            className="w-full lg:w-72"
          />
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(c) => c.id}
          emptyMessage="No companies match current filters."
          className="border-0 rounded-none bg-transparent"
        />
      </div>
    </div>
  );
}
