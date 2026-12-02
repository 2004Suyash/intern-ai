"use client";

import Link from "next/link";
import { BellIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Notification } from "@/types/notification";

export function DashboardNotificationsCard({ notifications }: { notifications: Notification[] }) {
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BellIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Activity &amp; Alerts</h3>
          </div>
          <span className="rounded-full border border-orange-500/25 bg-orange-500/10 px-2 py-0.5 text-[11px] font-medium text-orange-600 dark:text-orange-400 tabular-nums">
            {unreadCount} unread
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {notifications.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No updates yet. Company decisions will appear here.
            </div>
          ) : (
            notifications.slice(0, 4).map((n) => {
              const cardContent = (
                <div
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl border p-3 transition-colors",
                    n.isRead ? "border-border/60 bg-muted/20" : "border-orange-500/25 bg-orange-500/5",
                    n.link && "hover:border-orange-500/45"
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
                    <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                      {n.message}
                    </p>
                  </div>
                </div>
              );

              return n.link ? (
                <Link key={n.id} href={n.link} className="block">
                  {cardContent}
                </Link>
              ) : (
                <div key={n.id}>{cardContent}</div>
              );
            })
          )}
        </div>
      </div>
    </Card>
  );
}
