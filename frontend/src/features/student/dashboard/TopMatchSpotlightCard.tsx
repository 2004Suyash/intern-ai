"use client";

import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScoreCircle } from "@/components/common/ScoreBar";
import { ROUTES } from "@/lib/constants";

export function TopMatchSpotlightCard({ topMatchScore }: { topMatchScore: number }) {
  return (
    <Link href={ROUTES.student.recommendations} className="block group h-full">
      <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm h-full flex flex-col items-center justify-between text-center transition-all duration-300 hover:border-primary/50 hover:shadow-[0_10px_35px_var(--theme-glow)]">
        <div className="w-full">
          <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
            <div className="flex items-center gap-2">
              <SparklesIcon className="size-4 text-primary" />
              <h3 className="text-sm font-bold text-foreground">Top AI Match Score</h3>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase">Rank #1</span>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center">
            <div className="relative p-3 rounded-full border border-primary/20 bg-primary/5 shadow-[0_0_25px_var(--theme-glow)]">
              <ScoreCircle score={topMatchScore} size="lg" />
            </div>
            <h4 className="mt-4 font-black text-base text-foreground">Best Match Identified</h4>
            <p className="mt-1 text-xs text-muted-foreground max-w-[200px] leading-relaxed">
              Your skills, branch &amp; preferences align with top candidate criteria.
            </p>
          </div>
        </div>

        <div className="mt-6 w-full pt-3 border-t border-border/50 dark:border-white/10">
          <div className="w-full rounded-xl border border-border/70 bg-muted/40 py-2 px-3 text-xs font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all flex items-center justify-center gap-1.5 dark:border-white/10 dark:bg-white/[0.04]">
            <span>Explore All Matching Internships</span>
            <ArrowRightIcon className="size-3.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
