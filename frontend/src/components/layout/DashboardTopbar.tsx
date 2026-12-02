"use client";

import type { ElementType } from "react";
import Link from "next/link";
import { BellIcon, ChevronDownIcon, LogOutIcon, MenuIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { initials } from "@/lib/formatters";
import { TopbarSearch, type TopbarSearchItem } from "./TopbarSearch";

export interface TopbarMenuLink {
  label: string;
  href: string;
  icon: ElementType;
}

interface DashboardTopbarProps {
  onMenuClick?: () => void;
  logoHref: string;
  badgeLabel?: string;
  BadgeIcon?: ElementType;
  searchItems: TopbarSearchItem[];
  searchPlaceholder: string;
  searchHeading: string;
  searchFallbackHref: string;
  searchFallbackLabel: (query: string) => string;
  searchEmptyText?: (query: string) => string;
  SearchFallbackIcon?: ElementType;
  notificationsHref: string;
  unreadCount?: number;
  user: { name?: string; email?: string; avatar?: string } | null;
  fallbackInitial: string;
  roleTitle: string;
  showExpandedProfileTrigger?: boolean;
  shortRoleLabel?: string;
  menuLinks: TopbarMenuLink[];
  onSignOut: () => void;
}

export function DashboardTopbar({
  onMenuClick,
  logoHref,
  badgeLabel,
  BadgeIcon,
  searchItems,
  searchPlaceholder,
  searchHeading,
  searchFallbackHref,
  searchFallbackLabel,
  searchEmptyText,
  SearchFallbackIcon,
  notificationsHref,
  unreadCount = 0,
  user,
  fallbackInitial,
  roleTitle,
  showExpandedProfileTrigger = false,
  shortRoleLabel,
  menuLinks,
  onSignOut,
}: DashboardTopbarProps) {
  return (
    <header className="relative z-30 flex h-16 items-center justify-between border-b border-border/80 bg-background/85 px-4 sm:px-6 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <MenuIcon className="size-5" />
        </Button>
        <Logo href={logoHref} size="sm" />
        {badgeLabel && (
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
            {BadgeIcon && <BadgeIcon className="size-3 text-orange-500" />}
            {badgeLabel}
          </span>
        )}
      </div>

      <TopbarSearch
        items={searchItems}
        placeholder={searchPlaceholder}
        dropdownHeading={searchHeading}
        fallbackHref={searchFallbackHref}
        fallbackActionLabel={searchFallbackLabel}
        emptyText={searchEmptyText}
        FallbackIcon={SearchFallbackIcon}
      />

      <div className="flex items-center gap-2">
        <ThemeToggle />

        <div className="relative">
          <Link
            href={notificationsHref}
            aria-label="Notifications"
            className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-background text-foreground transition-colors hover:border-slate-300 hover:bg-muted/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20"
          >
            <BellIcon className="size-4" />
          </Link>
          {unreadCount > 0 && (
            <span className="pointer-events-none absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-orange-600 text-[9px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              showExpandedProfileTrigger ? (
                <button
                  className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-background px-2 text-left outline-none transition-colors hover:border-slate-300 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-orange-500/30 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20 cursor-pointer"
                  aria-label="User menu"
                />
              ) : (
                <button
                  className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-background outline-none transition-colors hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-orange-500/30 dark:border-white/10 dark:bg-white/[0.04] cursor-pointer"
                  aria-label="User menu"
                />
              )
            }
          >
            <Avatar className="size-7 pointer-events-none">
              {user?.avatar && (
                <AvatarImage src={user.avatar} alt={user.name || "User avatar"} />
              )}
              <AvatarFallback className="text-[11px] font-semibold bg-orange-500/15 text-orange-600 dark:text-orange-400">
                {user?.name ? initials(user.name) : fallbackInitial}
              </AvatarFallback>
            </Avatar>
            {showExpandedProfileTrigger && (
              <>
                <div className="hidden xl:block min-w-0 pr-0.5">
                  <p className="text-xs font-semibold text-foreground leading-tight truncate">
                    {user?.name || "Student"}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                    {shortRoleLabel ?? roleTitle}
                  </p>
                </div>
                <ChevronDownIcon className="size-3.5 text-muted-foreground hidden xl:block" />
              </>
            )}
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-48 rounded-xl border border-slate-200 bg-popover p-1.5 shadow-lg ring-0 dark:border-white/12 dark:bg-[#0e1424]"
          >
            {menuLinks.map((item) => {
              const Icon = item.icon;
              return (
                <DropdownMenuItem
                  key={item.href}
                  render={
                    <Link
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-foreground cursor-pointer"
                    />
                  }
                >
                  <Icon className="size-4 text-muted-foreground" />
                  <span>{item.label}</span>
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator className="my-1 bg-slate-200/80 dark:bg-white/[0.08]" />
            <DropdownMenuItem
              onClick={onSignOut}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-600 focus:text-rose-600 dark:text-rose-400 dark:focus:text-rose-400 cursor-pointer"
            >
              <LogOutIcon className="size-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
