"use client";

import { SettingsIcon, ShieldIcon } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/lib/constants";
import { ADMIN_SEARCH_ITEMS } from "./adminSearchItems";

interface AdminTopbarProps {
  onMenuClick?: () => void;
}

export function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  const { user, signOut } = useAuth();

  return (
    <DashboardTopbar
      onMenuClick={onMenuClick}
      logoHref={ROUTES.admin.dashboard}
      badgeLabel="Admin Governance"
      BadgeIcon={ShieldIcon}
      searchItems={ADMIN_SEARCH_ITEMS}
      searchPlaceholder="Search students, companies, allocations, rules, analytics... (e.g. 'allocation', 'rules')"
      searchHeading="National Governance Search"
      searchFallbackHref={ROUTES.admin.allocations}
      searchFallbackLabel={(q) => `Search Allocations for "${q}"`}
      searchEmptyText={(q) => `No governance tools found for "${q}"`}
      notificationsHref={ROUTES.admin.notifications}
      user={user}
      fallbackInitial="A"
      roleTitle="System Administrator"
      menuLinks={[
        { label: "Settings", href: ROUTES.admin.settings, icon: SettingsIcon },
        { label: "Admins Management", href: ROUTES.admin.administrators, icon: ShieldIcon },
      ]}
      onSignOut={signOut}
    />
  );
}
