"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  BuildingIcon,
  CheckCircle2Icon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import type { Company } from "@/types/company";
import type { Internship } from "@/types/internship";

interface PendingCompaniesCardProps {
  pendingCompanies: Company[];
  pendingInternships?: Internship[];
  pendingStudentVerifications?: number;
  pendingReallocations?: number;
  pendingSwaps?: number;
}

export function PendingCompaniesCard({
  pendingCompanies,
  pendingInternships = [],
  pendingStudentVerifications = 0,
  pendingReallocations = 0,
  pendingSwaps = 0,
}: PendingCompaniesCardProps) {
  const totalPending = pendingCompanies.length + pendingInternships.length;

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BuildingIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Pending Approvals Queue</h3>
          </div>
          <Link
            href={ROUTES.admin.companies}
            className="text-xs font-medium text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-2.5">
          {totalPending === 0 ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-border/70 py-8 text-xs text-muted-foreground">
              <CheckCircle2Icon className="size-4 text-emerald-500" />
              <span>All company and internship approvals are up to date.</span>
            </div>
          ) : (
            <>
              {pendingCompanies.slice(0, 3).map((company) => (
                <div
                  key={company.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 hover:border-orange-500/40 hover:bg-muted/40 transition-colors dark:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                      <BuildingIcon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-xs text-foreground truncate">
                        {company.companyName}
                      </h4>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {company.city}, {company.state} · {company.sector}
                      </p>
                    </div>
                  </div>
                  <LinkButton
                    href={`${ROUTES.admin.companies}/${company.id}`}
                    size="sm"
                    variant="outline"
                    className="rounded-lg h-7 px-2.5 text-[11px] font-semibold shrink-0"
                  >
                    Review
                  </LinkButton>
                </div>
              ))}

              {pendingInternships.slice(0, 2).map((internship) => (
                <div
                  key={internship.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 hover:border-orange-500/40 hover:bg-muted/40 transition-colors dark:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="size-8 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                      <BriefcaseIcon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-xs text-foreground truncate">
                        {internship.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {internship.companyName} · {internship.seats} seats
                      </p>
                    </div>
                  </div>
                  <LinkButton
                    href={ROUTES.admin.internshipsPending}
                    size="sm"
                    variant="outline"
                    className="rounded-lg h-7 px-2.5 text-[11px] font-semibold shrink-0"
                  >
                    Review
                  </LinkButton>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/60 grid grid-cols-3 gap-2">
        <Link
          href={ROUTES.admin.studentVerification}
          className="rounded-xl border border-border/60 bg-muted/20 px-2.5 py-2 text-center hover:border-orange-500/40 transition-colors"
        >
          <p className="text-sm font-bold text-foreground tabular-nums">
            {pendingStudentVerifications}
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Student KYC</p>
        </Link>
        <Link
          href={ROUTES.admin.reallocation}
          className="rounded-xl border border-border/60 bg-muted/20 px-2.5 py-2 text-center hover:border-orange-500/40 transition-colors"
        >
          <p className="text-sm font-bold text-foreground tabular-nums">
            {pendingReallocations}
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Reallocations</p>
        </Link>
        <Link
          href={ROUTES.admin.swaps}
          className="rounded-xl border border-border/60 bg-muted/20 px-2.5 py-2 text-center hover:border-orange-500/40 transition-colors"
        >
          <p className="text-sm font-bold text-foreground tabular-nums">
            {pendingSwaps}
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Swap Requests</p>
        </Link>
      </div>
    </Card>
  );
}
