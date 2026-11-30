"use client";

import { BriefcaseIcon, GraduationCapIcon, SettingsIcon, UserIcon } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";
import { ROUTES } from "@/lib/constants";
import { STUDENT_SEARCH_ITEMS } from "./studentSearchItems";

interface StudentTopbarProps {
  onMenuClick?: () => void;
}

export function StudentTopbar({ onMenuClick }: StudentTopbarProps) {
  const { user, signOut } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <DashboardTopbar
      onMenuClick={onMenuClick}
      logoHref={ROUTES.student.dashboard}
      badgeLabel="Student Portal"
      BadgeIcon={GraduationCapIcon}
      searchItems={STUDENT_SEARCH_ITEMS}
      searchPlaceholder="Search tools, skills, resume, internships... (e.g. 'skill', 'resume')"
      searchHeading="Smart Search Results"
      searchFallbackHref={ROUTES.student.internships}
      searchFallbackLabel={(q) => `Search all internships matching "${q}"`}
      SearchFallbackIcon={BriefcaseIcon}
      notificationsHref={ROUTES.student.notifications}
      unreadCount={unreadCount}
      user={user}
      fallbackInitial="A"
      roleTitle="Student Candidate"
      shortRoleLabel="Student"
      showExpandedProfileTrigger
      menuLinks={[
        { label: "My Profile", href: ROUTES.student.profile, icon: UserIcon },
        { label: "Settings", href: ROUTES.student.settings, icon: SettingsIcon },
      ]}
      onSignOut={signOut}
    />
  );
}
