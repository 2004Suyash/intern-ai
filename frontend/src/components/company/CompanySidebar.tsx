"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  BuildingIcon,
  BriefcaseIcon,
  ClipboardListIcon,
  UsersIcon,
  AwardIcon,
  BarChart3Icon,
  SettingsIcon,
  StarIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";

const NAV = [
  { href: ROUTES.company.dashboard, label: "Dashboard", icon: LayoutDashboardIcon },
  { href: ROUTES.company.profile, label: "Profile", icon: BuildingIcon },
  { href: ROUTES.company.internships, label: "Internships", icon: BriefcaseIcon },
  { href: ROUTES.company.applications, label: "Applications", icon: ClipboardListIcon },
  { href: ROUTES.company.candidates, label: "Candidates", icon: UsersIcon },
  { href: ROUTES.company.allocations, label: "Allocations", icon: AwardIcon },
  { href: ROUTES.company.evaluations, label: "Evaluations", icon: StarIcon },
  { href: ROUTES.company.analytics, label: "Analytics", icon: BarChart3Icon },
  { href: ROUTES.company.settings, label: "Settings", icon: SettingsIcon },
];

export function CompanySidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 flex-col border-r border-sidebar-border bg-sidebar transition-all">
      <div className="px-5 py-3 border-b border-sidebar-border/60">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">
          Company Workspace
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className={cn("size-4 shrink-0", active && "text-primary")} />
              <span className="flex-1 truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
