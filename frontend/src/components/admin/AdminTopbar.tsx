"use client";

import { ScrollTextIcon, SettingsIcon, ShieldIcon } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";
import { ROUTES } from "@/lib/constants";
import { ADMIN_SEARCH_ITEMS } from "./adminSearchItems";

interface AdminTopbarProps {
  onMenuClick?: () => void;
}

export function AdminTopbar({ onMenuClick }: AdminTopbarProps) {
  const { user, signOut } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <DashboardTopbar
      onMenuClick={onMenuClick}
      logoHref={ROUTES.admin.dashboard}
      searchItems={ADMIN_SEARCH_ITEMS}
      searchPlaceholder="Search students, companies, allocations..."
      searchHeading="Admin Search"
      searchFallbackHref={ROUTES.admin.allocations}
      searchFallbackLabel={(q) => `Search Allocations for "${q}"`}
      searchEmptyText={(q) => `No admin tools found for "${q}"`}
      notificationsHref={ROUTES.admin.notifications}
      unreadCount={unreadCount}
      user={user}
      fallbackInitial="A"
      roleTitle="System Administrator"
      shortRoleLabel="Admin"
      showExpandedProfileTrigger
      menuLinks={[
        { label: "Administrators", href: ROUTES.admin.administrators, icon: ShieldIcon },
        { label: "Audit Logs", href: ROUTES.admin.auditLogs, icon: ScrollTextIcon },
        { label: "Settings", href: ROUTES.admin.settings, icon: SettingsIcon },
      ]}
      onSignOut={signOut}
    />
  );
}
