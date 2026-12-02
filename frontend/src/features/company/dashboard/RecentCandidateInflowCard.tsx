"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ClipboardListIcon,
  FileTextIcon,
  MessageSquareTextIcon,
  UserCheckIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatRelativeTime } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { buildFallbackApplicantDetails } from "@/services/applicationStore";
import type { Application } from "@/types/application";

export function RecentCandidateInflowCard({ applications }: { applications: Application[] }) {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <ClipboardListIcon className="size-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-foreground">Recent Candidate Applications</h3>
        </div>
        <Link
          href={ROUTES.company.applications}
          className="text-xs font-medium text-orange-500 hover:underline flex items-center gap-0.5"
        >
          <span>View All ({applications.length})</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-2.5">
        {applications.length === 0 ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            No student applications received yet.
          </div>
        ) : (
          applications.slice(0, 5).map((app) => {
            const details = buildFallbackApplicantDetails(app);
            return (
              <div
                key={app.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3.5 hover:border-orange-500/40 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="size-9 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                    <UserCheckIcon className="size-4" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-xs sm:text-sm text-foreground truncate">
                        {app.studentName}
                      </p>
                      <StatusBadge status={app.status} />
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {app.internshipTitle} · {details.degreeName} ({details.experienceType}) ·{" "}
                      {formatRelativeTime(app.appliedAt)}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground">
                      {details.cvFileName && (
                        <span className="inline-flex items-center gap-1 text-foreground/80">
                          <FileTextIcon className="size-3 text-orange-500" />
                          {details.cvFileName}
                        </span>
                      )}
                      {app.notes && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 truncate max-w-xs">
                          <MessageSquareTextIcon className="size-3 shrink-0" />
                          Remark saved
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {app.matchScore}% Match
                  </span>
                  <LinkButton
                    href={`${ROUTES.company.applications}/${app.id}`}
                    variant="outline"
                    size="sm"
                    className="rounded-xl h-8 px-3 text-xs font-semibold"
                  >
                    Review
                  </LinkButton>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
