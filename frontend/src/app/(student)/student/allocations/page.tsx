"use client";

import {
  ArrowRightIcon,
  AwardIcon,
  Building2Icon,
  CalendarIcon,
  IndianRupeeIcon,
  MapPinIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { EmptyState } from "@/components/common/EmptyState";
import { LinkButton } from "@/components/ui/button";
import { useAllocations } from "@/hooks/useAllocations";
import { ROUTES } from "@/lib/constants";
import { formatDate, formatStipend } from "@/lib/formatters";

const ALLOCATION_STEPS = [
  {
    step: "1",
    title: "Apply to Internships",
    detail: "Submit applications to roles that match your skills and preferences.",
  },
  {
    step: "2",
    title: "Matching & Ranking",
    detail: "Candidates are ranked by skill fit, eligibility, and seat availability.",
  },
  {
    step: "3",
    title: "Seat Confirmation",
    detail: "Confirmed offers appear here with reporting dates and stipend details.",
  },
];

export default function AllocationsPage() {
  const { allocations } = useAllocations();

  if (allocations.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title="My Allocation" />

        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            icon={AwardIcon}
            title="No allocation finalized yet"
            description="Once an internship seat is allocated to you, your offer details and reporting schedule will appear here."
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <LinkButton
                href={ROUTES.student.internships}
                size="sm"
                className="gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <span>Browse Internships</span>
                <ArrowRightIcon className="size-3.5" />
              </LinkButton>
              <LinkButton
                href={ROUTES.student.applications}
                variant="outline"
                size="sm"
                className="rounded-xl font-medium"
              >
                View Applications
              </LinkButton>
            </div>
          </EmptyState>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-foreground">How Allocation Works</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {ALLOCATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                    {item.step}
                  </span>
                  <h4 className="text-xs font-semibold text-foreground">{item.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="My Allocation">
        <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          {allocations.length} {allocations.length === 1 ? "allocation" : "allocations"}
        </span>
      </PageHeader>

      {/* Allocation Cards */}
      <div className="space-y-4">
        {allocations.map((al) => {
          const initial = al.companyName?.slice(0, 2).toUpperCase() || "IN";

          return (
            <div
              key={al.id}
              className="relative overflow-hidden rounded-2xl border border-border/80 border-l-4 border-l-emerald-500 bg-card p-6 shadow-sm transition-colors hover:border-primary/40"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 min-w-0 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold">
                      {initial}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-semibold text-foreground">
                          {al.internshipTitle}
                        </h3>
                        <StatusBadge status={al.status} />
                      </div>

                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2Icon className="size-3.5 shrink-0 text-primary/80" />
                        <span className="font-medium text-foreground/85">{al.companyName}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 text-xs">
                    <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
                      <span className="block text-[11px] text-muted-foreground">Location</span>
                      <div className="mt-1 flex items-center gap-1.5 font-medium text-foreground">
                        <MapPinIcon className="size-3.5 shrink-0 text-primary/80" />
                        <span className="truncate">{al.location}</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
                      <span className="block text-[11px] text-muted-foreground">Duration</span>
                      <div className="mt-1 flex items-center gap-1.5 font-medium text-foreground">
                        <CalendarIcon className="size-3.5 shrink-0 text-primary/80" />
                        <span className="truncate">
                          {formatDate(al.startDate)} – {formatDate(al.endDate)}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/60 bg-muted/20 p-3">
                      <span className="block text-[11px] text-muted-foreground">Stipend</span>
                      <div className="mt-1 flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                        <IndianRupeeIcon className="size-3.5 shrink-0" />
                        <span>{formatStipend(al.stipend)} / month</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-4 sm:flex-row lg:w-56 lg:flex-col lg:justify-center lg:border-t-0 lg:pt-0 shrink-0">
                  <div className="flex items-center gap-3">
                    <ScoreCircle score={al.matchScore} size="md" />
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                        Match Score
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {al.matchScore}% Match
                      </span>
                    </div>
                  </div>

                  <LinkButton
                    href={`/student/allocations/${al.id}`}
                    size="sm"
                    className="w-full gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <span>View Details</span>
                    <ArrowRightIcon className="size-3.5" />
                  </LinkButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Onboarding Steps */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Next Steps</h3>
        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/8 p-4 space-y-1">
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              1. Offer Confirmed
            </p>
            <p className="text-muted-foreground">
              Your internship seat has been confirmed in the current allocation round.
            </p>
          </div>
          <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1">
            <p className="font-semibold text-foreground">2. Document Verification</p>
            <p className="text-muted-foreground">
              Review joining details and submit required onboarding documents.
            </p>
          </div>
          <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1">
            <p className="font-semibold text-foreground">3. Start Internship</p>
            <p className="text-muted-foreground">
              Report on your start date as outlined in the allocation details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
