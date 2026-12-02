"use client";

import { Building2Icon, ClipboardCheckIcon, PlusIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import type { Company } from "@/types/company";

export function CompanyDashboardHero({ company }: { company: Company }) {
  return (
    <div className="flex flex-col gap-3.5 pb-4 border-b border-border/60 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1 min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px] leading-tight">
          Welcome, {company.companyName}
        </h1>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
            <Building2Icon className="size-4 text-orange-500 shrink-0" />
            {company.sector || "Software Development"}
          </span>
          <span className="text-muted-foreground/40">·</span>
          <span>
            {company.city || "Bengaluru"}, {company.state || "Karnataka"}
          </span>
          {company.employeeCount && (
            <>
              <span className="text-muted-foreground/40">·</span>
              <span>{company.employeeCount} employees</span>
            </>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <LinkButton
          href={ROUTES.company.applications}
          variant="outline"
          size="sm"
          className="h-9 rounded-xl px-3.5 text-xs font-medium"
        >
          <ClipboardCheckIcon className="size-3.5 mr-1.5 text-orange-500" />
          <span>Review Applications</span>
        </LinkButton>
        <LinkButton
          href={ROUTES.company.createInternship}
          size="sm"
          className="h-9 rounded-xl bg-orange-500 hover:bg-orange-600 px-4 text-xs font-semibold text-white shadow-xs transition-colors"
        >
          <PlusIcon className="size-3.5 mr-1.5" />
          <span>Post Internship</span>
        </LinkButton>
      </div>
    </div>
  );
}
