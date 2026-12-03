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
import type { Student } from "@/types/student";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_TABS = ["All", "Verified", "Pending", "Rejected"] as const;

export default function AdminStudentsPage() {
  const { students } = useAdmin();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const counts = {
    All: students.length,
    Verified: students.filter((s) => s.verificationStatus === "Verified").length,
    Pending: students.filter((s) => s.verificationStatus === "Pending").length,
    Rejected: students.filter((s) => s.verificationStatus === "Rejected").length,
  };

  const filtered = students.filter((s) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      s.fullName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.university.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || s.verificationStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: Column<Student>[] = [
    {
      key: "name",
      header: "Student",
      cell: (s) => (
        <div className="flex items-center gap-2.5 max-w-[210px]">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 font-semibold text-xs shrink-0">
            {s.fullName?.slice(0, 2).toUpperCase() || "ST"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{s.fullName}</p>
            <p className="text-[11px] text-muted-foreground truncate">{s.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "university",
      header: "Institution",
      cell: (s) => (
        <div className="max-w-[230px]" title={s.university}>
          <p className="text-xs font-medium text-foreground truncate">{s.university}</p>
          <p className="text-[11px] text-muted-foreground truncate">
            {s.branch} · {s.degree}
          </p>
        </div>
      ),
    },
    {
      key: "cgpa",
      header: "CGPA",
      cell: (s) => (
        <span className="inline-flex rounded-md border border-border/80 bg-muted/40 px-2 py-0.5 text-xs font-semibold text-foreground tabular-nums">
          {s.cgpa.toFixed(2)}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      className: "hidden md:table-cell",
      cell: (s) => (
        <span className="block max-w-[140px] truncate text-xs text-muted-foreground">
          {s.city}, {s.state}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (s) => (
        <div className="flex items-center gap-1.5">
          <StatusBadge status={s.verificationStatus} />
          {!s.isActive && (
            <Badge variant="outline" className="text-[10px] text-muted-foreground">
              Inactive
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "joined",
      header: "Registered",
      className: "hidden xl:table-cell",
      cell: (s) => (
        <span className="text-xs text-muted-foreground tabular-nums">
          {formatDate(s.createdAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "text-right",
      cell: (s) => (
        <div className="flex justify-end">
          <LinkButton
            href={`${ROUTES.admin.students}/${s.id}`}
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
        title="Students"
        description={`${students.length} registered candidates · ${counts.Verified} verified · ${counts.Pending} pending verification`}
      >
        <LinkButton
          href={ROUTES.admin.studentVerification}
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
        {/* Unified Table Toolbar */}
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
                      "rounded-md px-1.5 py-0.2 text-[10px] tabular-nums",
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
            placeholder="Search by name, email, or institution..."
            className="w-full lg:w-72"
          />
        </div>

        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(s) => s.id}
          emptyMessage="No students found matching current filters."
          className="border-0 rounded-none bg-transparent"
        />
      </div>
    </div>
  );
}
