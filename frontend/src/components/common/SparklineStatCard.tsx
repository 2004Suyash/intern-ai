"use client";

import Link from "next/link";
import type { ElementType } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SparklineStatCardProps {
  title: string;
  value: string | number;
  trendText?: string;
  trendPositive?: boolean;
  href: string;
  icon: ElementType;
  iconContainerClass: string;
  strokeClass: string;
  sparklinePath: string;
}

export function SparklineStatCard({
  title,
  value,
  trendText,
  trendPositive = true,
  href,
  icon: Icon,
  iconContainerClass,
  strokeClass,
  sparklinePath,
}: SparklineStatCardProps) {
  return (
    <Link href={href} className="block group">
      <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-5 shadow-xs transition-colors hover:border-orange-500/40 dark:border-white/[0.08] dark:bg-[#0d1220]">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-xl border",
              iconContainerClass
            )}
          >
            <Icon className="size-4.5" />
          </div>
          <div className="w-20 h-8">
            <svg viewBox="0 0 100 32" className={cn("w-full h-full fill-none stroke-[1.75]", strokeClass)}>
              <path d={sparklinePath} strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="mt-3.5 flex items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              {title}
            </p>
            <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-tight text-foreground">
              {value}
            </p>
          </div>
          {trendText && (
            <span
              className={cn(
                "text-[11px] font-medium",
                trendPositive
                  ? "text-emerald-500 dark:text-emerald-400"
                  : "text-muted-foreground"
              )}
            >
              {trendText}
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}
