"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ClipboardListIcon,
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  PaletteIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatRelativeTime } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Application } from "@/types/application";

const ROW_ICONS = [
  { icon: CodeIcon, color: "text-blue-600 bg-blue-500/10 dark:text-blue-400" },
  { icon: LayersIcon, color: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400" },
  { icon: DatabaseIcon, color: "text-purple-600 bg-purple-500/10 dark:text-purple-400" },
  { icon: PaletteIcon, color: "text-amber-600 bg-amber-500/10 dark:text-amber-400" },
];

export function RecentApplicationsCard({ applications }: { applications: Application[] }) {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <ClipboardListIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Recent Applications</h3>
          </div>
          <Link
            href={ROUTES.student.applications}
            className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-0.5"
          >
            <span>View all</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-2.5">
          {applications.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No applications submitted yet. Browse internships to apply.
            </div>
          ) : (
            applications.slice(0, 4).map((app, idx) => {
              const { icon: Icon, color } = ROW_ICONS[idx % ROW_ICONS.length];
              return (
                <div
                  key={app.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/20 p-3 hover:border-orange-500/35 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={cn("size-8 shrink-0 rounded-lg flex items-center justify-center", color)}>
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-xs text-foreground truncate">{app.internshipTitle}</p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {app.companyName} · {formatRelativeTime(app.appliedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-xs font-semibold tabular-nums text-foreground">{app.matchScore}%</span>
                    <StatusBadge status={app.status} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </Card>
  );
}
