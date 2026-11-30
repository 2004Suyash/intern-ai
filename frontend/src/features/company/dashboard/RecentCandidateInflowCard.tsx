"use client";

import Link from "next/link";
import { ArrowRightIcon, ClipboardListIcon, UserCheckIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatRelativeTime } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import type { Application } from "@/types/application";

export function RecentCandidateInflowCard({ applications }: { applications: Application[] }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <ClipboardListIcon className="size-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Recent Candidate Inflow</h3>
        </div>
        <Link
          href={ROUTES.company.applications}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
        >
          <span>View All</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {applications.slice(0, 4).map((app) => (
          <div
            key={app.id}
            className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5 hover:border-primary/40 hover:bg-muted/40 transition-all dark:border-white/10 dark:bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-9 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-xs shrink-0">
                <UserCheckIcon className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-xs text-foreground truncate">{app.studentName}</p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {app.internshipTitle} · {formatRelativeTime(app.appliedAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold font-mono text-emerald-500">
                  {app.matchScore}% Match
                </span>
                <StatusBadge status={app.status} />
              </div>
              <LinkButton
                href={`${ROUTES.company.applications}/${app.id}`}
                variant="ghost"
                size="sm"
                className="rounded-xl h-8 px-2.5 text-xs font-bold"
              >
                Review
              </LinkButton>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
