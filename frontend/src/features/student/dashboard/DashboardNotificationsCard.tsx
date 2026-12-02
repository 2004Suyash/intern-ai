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
    <Card className="rounded-2xl border border-border/80 bg-card/90 p-5 shadow-xs h-full flex flex-col justify-between dark:border-white/[0.08] dark:bg-[#0d1220]">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <BellIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
          </div>
          <Link
            href={ROUTES.student.notifications}
            className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-0.5"
          >
            <span>View all</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No new notifications.
            </div>
          ) : (
            notifications.slice(0, 4).map((n) => (
              <div
                key={n.id}
                className={cn(
                  "flex items-start gap-2.5 rounded-xl border p-3 transition-colors",
                  n.isRead
                    ? "border-border/60 bg-muted/20 dark:border-white/[0.07] dark:bg-white/[0.02]"
                    : "border-orange-500/25 bg-orange-500/5"
                )}
              >
                <div
                  className={cn(
                    "mt-1.5 size-1.5 rounded-full shrink-0",
                    n.isRead ? "bg-muted-foreground/40" : "bg-orange-500"
                  )}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground truncate">{n.title}</p>
                    <span className="text-[10px] text-muted-foreground shrink-0">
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
    </Card>
  );
}
