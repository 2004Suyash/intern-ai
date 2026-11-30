"use client";

import { ArrowRightIcon, CheckCircle2Icon, ShieldCheckIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import type { Company } from "@/types/company";

export function CorporateStatusCard({ company }: { company: Company }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Corporate Status</h3>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-emerald-500 dark:text-emerald-400">
                Enterprise Quota Active
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                GST &amp; CIN verified by Ministry portal
              </p>
            </div>
            <CheckCircle2Icon className="size-5 text-emerald-500" />
          </div>

          <div className="rounded-2xl border border-border/60 bg-muted/20 p-3.5 space-y-2 dark:border-white/10 dark:bg-white/[0.02]">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground font-medium">Industry Sector</span>
              <span className="font-bold text-foreground">{company.sector || "Information Technology"}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground font-medium">Headquarters</span>
              <span className="font-bold text-foreground">
                {company.city || "Bengaluru"}, {company.state || "Karnataka"}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground font-medium">Corporate ID</span>
              <span className="font-bold font-mono text-primary">{company.id}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/10">
        <LinkButton
          href={ROUTES.company.profile}
          variant="outline"
          size="sm"
          className="w-full rounded-xl text-xs font-bold"
        >
          <span>Manage Corporate Profile</span>
          <ArrowRightIcon className="size-3.5 ml-1" />
        </LinkButton>
      </div>
    </Card>
  );
}
