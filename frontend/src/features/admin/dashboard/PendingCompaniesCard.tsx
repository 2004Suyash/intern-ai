"use client";

import Link from "next/link";
import { ArrowRightIcon, BuildingIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import type { Company } from "@/types/company";

export function PendingCompaniesCard({ pendingCompanies }: { pendingCompanies: Company[] }) {
  return (
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <BuildingIcon className="size-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Pending Company Approvals</h3>
        </div>
        <Link
          href={ROUTES.admin.companies}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
        >
          <span>View All</span>
          <ArrowRightIcon className="size-3" />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {pendingCompanies.length === 0 ? (
          <div className="py-8 text-center text-xs text-muted-foreground">
            All companies are verified. Zero pending approvals.
          </div>
        ) : (
          pendingCompanies.slice(0, 3).map((company) => (
            <div
              key={company.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3.5 hover:border-primary/40 hover:bg-muted/40 transition-all dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div>
                <h4 className="font-bold text-xs text-foreground truncate">{company.companyName}</h4>
                <p className="text-[11px] text-muted-foreground">
                  {company.city}, {company.state} · Sector: {company.sector}
                </p>
              </div>
              <LinkButton
                href={`${ROUTES.admin.companies}/${company.id}`}
                size="sm"
                className="rounded-xl h-8 px-3 text-xs font-bold"
              >
                Review &amp; Verify
              </LinkButton>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
