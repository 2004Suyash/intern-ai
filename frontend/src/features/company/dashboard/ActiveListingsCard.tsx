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
    <Card className="rounded-3xl border border-border/80 bg-card/90 p-6 backdrop-blur-xl shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <BriefcaseIcon className="size-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Active Listings</h3>
          </div>
          <Link
            href={ROUTES.company.internships}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ArrowRightIcon className="size-3" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {internships.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-border/60 bg-muted/20 p-3 hover:border-primary/40 hover:bg-muted/40 transition-all dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-xs text-foreground truncate">{item.title}</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {item.city}, {item.state} · {item.duration}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs">
                <span className="text-[11px] text-muted-foreground">
                  <span className="font-bold text-foreground">{item.totalApplications}</span> applicants
                </span>
                <span className="text-[11px] font-bold text-primary font-mono">
                  {item.availableSeats} seats left
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-border/50 dark:border-white/10">
        <LinkButton
          href={ROUTES.company.createInternship}
          variant="outline"
          size="sm"
          className="w-full rounded-xl text-xs font-bold"
        >
          <PlusIcon className="size-3.5 mr-1" />
          <span>Create New Posting</span>
        </LinkButton>
      </div>
    </Card>
  );
}
