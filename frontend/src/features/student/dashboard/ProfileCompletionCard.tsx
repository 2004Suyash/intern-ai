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
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <TargetIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Profile Completion</h3>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
            {steps.filter((s) => s.completed).length}/{steps.length} steps
          </span>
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
                strokeWidth="9"
                className="text-muted/40 dark:text-white/[0.05]"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#f97316"
                strokeWidth="9"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 * (1 - profileCompletion / 100)}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-foreground tabular-nums">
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

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/[0.08]">
        <LinkButton
          href={ROUTES.student.profile}
          className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-xs py-2 hover:brightness-110 transition-all"
        >
          <span>Update Profile</span>
          <ArrowRightIcon className="size-3.5 ml-1" />
        </LinkButton>
      </div>
    </Card>
  );
}
