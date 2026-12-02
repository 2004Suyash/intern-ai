"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  BookmarkIcon,
  Building2Icon,
  CheckCircle2Icon,
  ClockIcon,
  IndianRupeeIcon,
  MapPinIcon,
  UsersIcon,
  XIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "@/components/common/SearchInput";
import { FilterBar } from "@/components/common/FilterBar";
import { Pagination } from "@/components/common/Pagination";
import { EmptyState } from "@/components/common/EmptyState";
import { LinkButton } from "@/components/ui/button";
import { useInternships } from "@/hooks/useInternships";
import { formatStipendRange } from "@/lib/formatters";
import { sectors } from "@/data/sectors";
import { popularCities } from "@/data/locations";

const SECTOR_OPTIONS = sectors.map((s) => ({ label: s, value: s }));
const LOCATION_OPTIONS = popularCities.map((c) => ({ label: c, value: c }));
const WORKMODE_OPTIONS = [
  { label: "Remote", value: "Remote" },
  { label: "Hybrid", value: "Hybrid" },
  { label: "On-site", value: "On-site" },
];
const DURATION_OPTIONS = [
  { label: "1 Month", value: "1 Month" },
  { label: "2 Months", value: "2 Months" },
  { label: "3 Months", value: "3 Months" },
  { label: "4 Months", value: "4 Months" },
  { label: "6 Months", value: "6 Months" },
];

const WORKMODE_BADGE_STYLE: Record<string, string> = {
  Remote: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  Hybrid: "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20",
  "On-site": "bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20",
};

export default function InternshipsPage() {
  const {
    internships,
    filters,
    updateFilter,
    clearFilters,
    page,
    setPage,
    totalPages,
    total,
  } = useInternships();

  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const hasActiveFilters = Boolean(
    filters.search ||
      (filters.sector && filters.sector !== "all") ||
      (filters.location && filters.location !== "all") ||
      (filters.workMode && filters.workMode !== "all") ||
      (filters.duration && filters.duration !== "all")
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Internships">
        <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
          {total} open {total === 1 ? "role" : "roles"}
        </span>
      </PageHeader>

      {/* Search & Filter Bar */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 max-w-md">
            <SearchInput
              value={filters.search}
              onChange={(v) => updateFilter("search", v)}
              placeholder="Search role, company, or sector..."
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <XIcon className="size-3.5" />
                Reset
              </button>
            )}
            <span className="text-xs text-muted-foreground">
              Showing <strong className="font-semibold text-foreground">{internships.length}</strong>{" "}
              of {total}
            </span>
          </div>
        </div>

        <FilterBar
          filters={[
            { key: "sector", placeholder: "All Sectors", options: SECTOR_OPTIONS },
            { key: "location", placeholder: "All Locations", options: LOCATION_OPTIONS },
            { key: "workMode", placeholder: "Work Mode", options: WORKMODE_OPTIONS },
            { key: "duration", placeholder: "Duration", options: DURATION_OPTIONS },
          ]}
          values={filters}
          onChange={updateFilter}
          onClear={clearFilters}
        />
      </div>

      {/* Internships Grid */}
      {internships.length === 0 ? (
        <EmptyState
          title="No internships match your filters"
          description="Try adjusting your search query or clearing active filters."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {internships.map((i) => {
            const isSaved = !!savedIds[i.id];
            const workModeStyle =
              WORKMODE_BADGE_STYLE[i.workMode] ||
              "bg-primary/10 text-primary border-primary/20";
            const initial = i.companyName?.slice(0, 2).toUpperCase() || "IN";

            return (
              <div
                key={i.id}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-xs font-bold">
                        {initial}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {i.title}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Building2Icon className="size-3.5 shrink-0" />
                          <span className="truncate">{i.companyName}</span>
                          <CheckCircle2Icon className="size-3 shrink-0 text-emerald-500" />
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => toggleSave(i.id, e)}
                      aria-label={isSaved ? "Unsave internship" : "Save internship"}
                      title={isSaved ? "Saved" : "Save"}
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isSaved
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      }`}
                    >
                      <BookmarkIcon className={`size-3.5 ${isSaved ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${workModeStyle}`}
                    >
                      {i.workMode}
                    </span>
                    {i.sector && (
                      <span className="inline-flex items-center rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 text-[11px] text-muted-foreground">
                        {i.sector}
                      </span>
                    )}
                  </div>

                  {/* Clean Metadata */}
                  <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPinIcon className="size-3.5 shrink-0 text-primary/80" />
                      <span className="truncate">
                        {i.city}, {i.state}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 min-w-0">
                      <ClockIcon className="size-3.5 shrink-0 text-primary/80" />
                      <span className="truncate">{i.duration}</span>
                    </div>

                    <div className="flex items-center gap-1.5 min-w-0">
                      <IndianRupeeIcon className="size-3.5 shrink-0 text-emerald-500" />
                      <span className="truncate font-medium text-foreground">
                        {formatStipendRange(i.stipendMin, i.stipendMax)}/mo
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 min-w-0">
                      <UsersIcon className="size-3.5 shrink-0 text-primary/80" />
                      <span className="truncate">
                        {i.availableSeats} {i.availableSeats === 1 ? "seat" : "seats"} left
                      </span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {i.requiredSkills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-foreground/80"
                      >
                        {s}
                      </span>
                    ))}
                    {i.requiredSkills.length > 3 && (
                      <span className="rounded-md bg-muted/40 px-2 py-0.5 text-[11px] text-muted-foreground">
                        +{i.requiredSkills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-3.5">
                  <span className="text-[11px] text-muted-foreground">
                    Min CGPA <strong className="font-semibold text-foreground">{i.minimumCGPA}</strong>
                  </span>

                  <LinkButton
                    href={`/student/internships/${i.id}`}
                    size="sm"
                    className="gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <span>View Role</span>
                    <ArrowRightIcon className="size-3.5" />
                  </LinkButton>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
