"use client";

import Link from "next/link";
import { ArrowRightIcon, BellIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Notification } from "@/types/notification";

export function DashboardNotificationsCard({ notifications }: { notifications: Notification[] }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <BellIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Notifications</h3>
          </div>
          <Link
            href={ROUTES.student.notifications}
            className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-0.5"
          >
            <span>View All</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No new notifications.
            </div>
          ) : (
            notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={cn(
                  "flex items-start gap-2.5 rounded-2xl border p-2.5 transition-all",
                  n.isRead
                    ? "border-border/60 bg-muted/20 dark:border-white/10 dark:bg-white/[0.02]"
                    : "border-primary/30 bg-primary/5 dark:bg-primary/10 shadow-[0_0_12px_var(--theme-glow)]"
                )}
              >
                <div className="mt-1 size-2 rounded-full bg-primary shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs font-bold text-foreground truncate">{n.title}</p>
                    <span className="text-[10px] text-muted-foreground/70 shrink-0 font-mono">
                      {formatRelativeTime(n.createdAt)}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">{n.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/10 text-center">
        <Link
          href={ROUTES.student.notifications}
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Manage Notification Preferences</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>
    </Card>
  );
}
