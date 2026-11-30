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
      <Card className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-[0_8px_30px_var(--theme-glow)] hover:-translate-y-1">
        <div className="flex items-start justify-between gap-3">
          <div
            className={cn(
              "flex size-11 items-center justify-center rounded-2xl border",
              iconContainerClass
            )}
          >
            <Icon className="size-5" />
          </div>
          <div className="w-24 h-9">
            <svg viewBox="0 0 100 32" className={cn("w-full h-full fill-none stroke-2", strokeClass)}>
              <path d={sparklinePath} strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="mt-3 flex items-baseline justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
              {title}
            </p>
            <p className="text-3xl font-black tabular-nums tracking-tight text-foreground">
              {value}
            </p>
          </div>
          {trendText && (
            <span
              className={cn(
                "text-xs font-bold flex items-center gap-0.5",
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
