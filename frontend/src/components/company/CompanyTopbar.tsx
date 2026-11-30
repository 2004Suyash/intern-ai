"use client";

import { BuildingIcon, SettingsIcon } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";
import { ROUTES } from "@/lib/constants";
import { COMPANY_SEARCH_ITEMS } from "./companySearchItems";

interface CompanyTopbarProps {
  onMenuClick?: () => void;
}

export function CompanyTopbar({ onMenuClick }: CompanyTopbarProps) {
  const { user, signOut } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <DashboardTopbar
      onMenuClick={onMenuClick}
      logoHref={ROUTES.company.dashboard}
      badgeLabel="Company Hub"
      BadgeIcon={BuildingIcon}
      searchItems={COMPANY_SEARCH_ITEMS}
      searchPlaceholder="Search candidates, internships, applicants, analytics... (e.g. 'candidate', 'post')"
      searchHeading="Corporate Search Results"
      searchFallbackHref={ROUTES.company.candidates}
      searchFallbackLabel={(q) => `Search Candidates for "${q}"`}
      searchEmptyText={(q) => `No matching tools found for "${q}"`}
      notificationsHref={ROUTES.company.notifications}
      unreadCount={unreadCount}
      user={user}
      fallbackInitial="C"
      roleTitle="Company Partner"
      menuLinks={[
        { label: "Company Profile", href: ROUTES.company.profile, icon: BuildingIcon },
        { label: "Settings", href: ROUTES.company.settings, icon: SettingsIcon },
      ]}
      onSignOut={signOut}
    />
  );
}
