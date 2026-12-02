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
          <SparklesIcon className="size-4 text-orange-500" />
          <h3 className="text-sm font-semibold text-foreground">
            Recommended Internships
          </h3>
        </div>
        <Link
          href={ROUTES.student.internships}
          className="text-xs font-medium text-orange-500 hover:underline inline-flex items-center gap-1"
        >
          <span>Browse all</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      {recommendations.length === 0 ? (
        <Card className="rounded-2xl border border-border/80 bg-card p-6 text-center shadow-sm">
          <p className="text-sm font-medium text-foreground">No personalized recommendations yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Add your technical skills and education in Profile to get tailored internship matches, or browse open internships directly.
          </p>
        </Card>
      ) : (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.slice(0, 3).map((rec) => (
          <Card
            key={rec.id}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between hover:border-orange-500/40 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-orange-500">
                    {rec.companyName}
                  </span>
                  <h4 className="font-semibold text-sm text-foreground leading-snug mt-0.5">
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
                    className="rounded-md bg-muted/40 border border-border/60 px-2 py-0.5 text-[10px] font-medium text-foreground/85 dark:bg-white/[0.04] dark:border-white/[0.08]"
                  >
                    {reason.split(" ")[0]}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs pt-2.5 border-t border-border/40 dark:border-white/[0.06]">
                <span className="font-semibold text-foreground tabular-nums flex items-center gap-1">
                  <DollarSignIcon className="size-3 text-emerald-500" />
                  {formatStipendRange(rec.stipendMin, rec.stipendMax)}
                </span>
                <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <ClockIcon className="size-3" />
                  {rec.duration}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/50 dark:border-white/[0.08]">
              <LinkButton
                href={`${ROUTES.student.internships}/${rec.internshipId}`}
                className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-xs py-2 hover:brightness-110 transition-all"
              >
                <span>View &amp; Apply</span>
                <ArrowRightIcon className="size-3.5 ml-1" />
              </LinkButton>
            </div>
          </Card>
        ))}
      </div>
      )}
    </div>
  );
}
