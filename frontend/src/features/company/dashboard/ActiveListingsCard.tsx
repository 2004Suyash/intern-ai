"use client";

import Link from "next/link";
import { ArrowRightIcon, BriefcaseIcon, PlusIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ROUTES } from "@/lib/constants";
import type { Internship } from "@/types/internship";

export function ActiveListingsCard({ internships }: { internships: Internship[] }) {
  return (
    <Card className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <BriefcaseIcon className="size-4 text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">Active Listings</h3>
          </div>
          <Link
            href={ROUTES.company.internships}
            className="text-xs font-medium text-orange-500 hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-2.5">
          {internships.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No active internship listings yet.
            </div>
          ) : (
            internships.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border/60 bg-muted/20 p-3.5 hover:border-orange-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-semibold text-xs text-foreground truncate">{item.title}</h4>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {item.city}, {item.workMode} · {item.duration}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">
                    Stipend:{" "}
                    <strong className="text-foreground">
                      ₹{item.stipendMin.toLocaleString("en-IN")}–
                      {item.stipendMax.toLocaleString("en-IN")}
                    </strong>
                  </span>
                  <span className="font-semibold text-orange-600 dark:text-orange-400 tabular-nums">
                    {item.availableSeats} seats open
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50">
        <LinkButton
          href={ROUTES.company.createInternship}
          variant="outline"
          size="sm"
          className="w-full rounded-xl text-xs font-semibold"
        >
          <PlusIcon className="size-3.5 mr-1" />
          <span>Create New Posting</span>
        </LinkButton>
      </div>
    </Card>
  );
}
