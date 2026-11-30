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
  { icon: CodeIcon, color: "text-blue-400 bg-blue-500/15" },
  { icon: LayersIcon, color: "text-emerald-400 bg-emerald-500/15" },
  { icon: DatabaseIcon, color: "text-purple-400 bg-purple-500/15" },
  { icon: PaletteIcon, color: "text-amber-400 bg-amber-500/15" },
];

export function RecentApplicationsCard({ applications }: { applications: Application[] }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <ClipboardListIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Recent Applications</h3>
          </div>
          <Link
            href={ROUTES.student.applications}
            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-0.5"
          >
            <span>View All</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {applications.slice(0, 4).map((app, idx) => {
            const { icon: Icon, color } = ROW_ICONS[idx % ROW_ICONS.length];
            return (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5 hover:border-primary/40 hover:bg-muted/40 transition-all dark:border-white/10 dark:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={cn("size-9 shrink-0 rounded-xl flex items-center justify-center font-bold text-xs", color)}>
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-foreground truncate">{app.internshipTitle}</p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {app.companyName} · {formatRelativeTime(app.appliedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-bold font-mono text-foreground">{app.matchScore}%</span>
                  <StatusBadge status={app.status} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/10 text-center">
        <Link
          href={ROUTES.student.applications}
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Track Application Lifecycles &amp; Status Updates</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
