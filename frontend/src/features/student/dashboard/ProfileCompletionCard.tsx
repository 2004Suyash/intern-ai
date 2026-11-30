"use client";

import { ArrowRightIcon, CheckCircle2Icon, CircleIcon, TargetIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProfileStep {
  label: string;
  completed: boolean;
}

interface ProfileCompletionCardProps {
  profileCompletion: number;
  steps: ProfileStep[];
}

export function ProfileCompletionCard({ profileCompletion, steps }: ProfileCompletionCardProps) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <TargetIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Profile Completion</h3>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-5">
          <div className="relative size-24 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="10"
                className="text-muted/40 dark:text-white/[0.04]"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="var(--theme-color, #ea580c)"
                strokeWidth="10"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 * (1 - profileCompletion / 100)}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-black text-foreground tabular-nums">
                {profileCompletion}%
              </span>
            </div>
          </div>

          <div className="space-y-1.5 flex-1 min-w-0">
            {steps.map((step) => (
              <div key={step.label} className="flex items-center gap-2 text-xs">
                {step.completed ? (
                  <CheckCircle2Icon className="size-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <CircleIcon className="size-3.5 text-muted-foreground/50 shrink-0" />
                )}
                <span
                  className={cn(
                    "truncate",
                    step.completed ? "text-foreground font-medium" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/10">
        <LinkButton
          href={ROUTES.student.profile}
          className="w-full rounded-xl bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-xs py-2 shadow-[0_0_15px_var(--theme-glow)] hover:scale-[1.01] transition-all"
        >
          <span>Complete Profile</span>
          <ArrowRightIcon className="size-3.5 ml-1" />
        </LinkButton>
      </div>
    </Card>
  );
}
