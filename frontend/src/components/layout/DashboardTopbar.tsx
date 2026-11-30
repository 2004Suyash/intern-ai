"use client";

import type { ElementType } from "react";
import Link from "next/link";
import { BellIcon, ChevronDownIcon, LogOutIcon, MenuIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  badgeLabel: string;
  BadgeIcon: ElementType;
  searchItems: TopbarSearchItem[];
  searchPlaceholder: string;
  searchHeading: string;
  searchFallbackHref: string;
  searchFallbackLabel: (query: string) => string;
  searchEmptyText?: (query: string) => string;
  SearchFallbackIcon?: ElementType;
  notificationsHref: string;
  unreadCount?: number;
  user: { name?: string; email?: string } | null;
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
        <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary shadow-[0_0_10px_var(--theme-glow)]">
          <BadgeIcon className="size-3" />
          {badgeLabel}
        </span>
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
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="rounded-lg"
          >
            <Link href={notificationsHref} className="flex items-center justify-center">
              <BellIcon className="size-4" />
            </Link>
          </Button>
          {unreadCount > 0 && (
            <span className="pointer-events-none absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground shadow-[0_0_8px_var(--theme-glow)]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              showExpandedProfileTrigger ? (
                <button
                  className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/60 py-1 px-2 text-left outline-none hover:border-primary/50 transition-all dark:bg-white/[0.04] dark:border-white/10 cursor-pointer"
                  aria-label="User menu"
                />
              ) : (
                <button
                  className="flex size-9 items-center justify-center rounded-full outline-none ring-1 ring-border/80 hover:ring-primary/50 transition-all"
                  aria-label="User menu"
                />
              )
            }
          >
            <Avatar className="size-8 pointer-events-none ring-1 ring-primary/30">
              <AvatarFallback className="text-xs font-bold bg-primary/15 text-primary">
                {user?.name ? initials(user.name) : fallbackInitial}
              </AvatarFallback>
            </Avatar>
            {showExpandedProfileTrigger && (
              <>
                <div className="hidden xl:block min-w-0 pr-1">
                  <p className="text-xs font-bold text-foreground leading-tight truncate">
                    {user?.name || "Student"}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase font-mono">
                    {shortRoleLabel ?? roleTitle}
                  </p>
                </div>
                <ChevronDownIcon className="size-3 text-muted-foreground hidden xl:block" />
              </>
            )}
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-52 rounded-2xl border-border/80 bg-popover/95 p-1 backdrop-blur-xl"
          >
            <div className="px-3 py-2.5">
              <p className="text-xs font-bold text-foreground truncate">{user?.name}</p>
              <p className="text-[11px] text-muted-foreground truncate">{user?.email}</p>
              <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                {roleTitle}
              </span>
            </div>
            <DropdownMenuSeparator className="bg-border/60" />
            {menuLinks.map((item) => {
              const Icon = item.icon;
              return (
                <DropdownMenuItem
                  key={item.href}
                  render={<Link href={item.href} className="flex items-center gap-2 text-xs" />}
                >
                  <Icon className="size-4 text-primary" />
                  {item.label}
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator className="bg-border/60" />
            <DropdownMenuItem
              onClick={onSignOut}
              className="text-destructive focus:text-destructive flex items-center gap-2 text-xs font-semibold cursor-pointer"
            >
              <LogOutIcon className="size-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
