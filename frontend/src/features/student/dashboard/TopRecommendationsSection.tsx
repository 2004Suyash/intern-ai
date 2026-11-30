"use client";

import Link from "next/link";
import { ArrowRightIcon, ClockIcon, DollarSignIcon, MapPinIcon, SparklesIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { formatStipendRange } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import type { Recommendation } from "@/types/recommendation";

export function TopRecommendationsSection({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <SparklesIcon className="size-4 text-primary" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground font-mono">
            Top AI Recommendations For You
          </h3>
        </div>
        <Link
          href={ROUTES.student.recommendations}
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>View All ({recommendations.length})</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.slice(0, 3).map((rec) => (
          <Card
            key={rec.id}
            className="rounded-3xl border border-border/80 bg-card/90 p-5 backdrop-blur-xl shadow-sm flex flex-col justify-between hover:border-primary/50 hover:shadow-[0_8px_30px_var(--theme-glow)] transition-all duration-300"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                    {rec.companyName}
                  </span>
                  <h4 className="font-extrabold text-sm text-foreground leading-tight mt-0.5">
                    {rec.internshipTitle}
                  </h4>
                  <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPinIcon className="size-3 text-muted-foreground/70" />
                    {rec.location} · {rec.workMode}
                  </p>
                </div>
                <div className="shrink-0">
                  <ScoreCircle score={rec.matchScore} size="sm" />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {rec.matchReasons.slice(0, 3).map((reason) => (
                  <span
                    key={reason}
                    className="rounded-lg bg-card border border-border/70 px-2 py-0.5 text-[10px] font-medium text-foreground/90 dark:bg-white/[0.04] dark:border-white/10"
                  >
                    {reason.split(" ")[0]}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-border/40 dark:border-white/5">
                <span className="font-bold text-foreground font-mono flex items-center gap-1">
                  <DollarSignIcon className="size-3 text-emerald-500" />
                  {formatStipendRange(rec.stipendMin, rec.stipendMax)}
                </span>
                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <ClockIcon className="size-3" />
                  {rec.duration}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/10">
              <LinkButton
                href={`${ROUTES.student.internships}/${rec.internshipId}`}
                className="w-full rounded-xl bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-xs py-2 shadow-[0_0_12px_var(--theme-glow)] hover:scale-[1.01] transition-all"
              >
                <span>Apply Now</span>
                <ArrowRightIcon className="size-3.5 ml-1" />
              </LinkButton>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
