"use client";

import { ArrowRightIcon, Building2Icon, GlobeIcon, MailIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import type { Company } from "@/types/company";

export function CorporateStatusCard({ company }: { company: Company }) {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Building2Icon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Organization Profile</h3>
          </div>
          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            {company.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-2.5">
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Company Name</span>
              <span className="font-semibold text-foreground text-right">{company.companyName}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Industry</span>
              <span className="font-semibold text-foreground text-right">
                {company.sector || "Software Development"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Location</span>
              <span className="font-semibold text-foreground text-right">
                {company.city || "Bengaluru"}, {company.state || "Karnataka"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Company Size</span>
              <span className="font-semibold text-foreground text-right">
                {company.employeeCount || "51-200"}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MailIcon className="size-3.5 text-orange-500 shrink-0" />
              <span className="truncate text-foreground font-medium">{company.email}</span>
            </div>
            {company.website && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <GlobeIcon className="size-3.5 text-orange-500 shrink-0" />
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="truncate text-foreground hover:text-orange-500 hover:underline font-medium"
                >
                  {company.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50">
        <LinkButton
          href={ROUTES.company.profile}
          variant="outline"
          size="sm"
          className="w-full rounded-xl text-xs font-semibold"
        >
          <span>Edit Organization Profile</span>
          <ArrowRightIcon className="size-3.5 ml-1" />
        </LinkButton>
      </div>
    </Card>
  );
}
