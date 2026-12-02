"use client";

import { useEffect, useState } from "react";
import { useNotificationStore } from "@/store/notificationStore";
import { mockNotifications } from "@/data/notifications";
import { useAuthStore } from "@/store/authStore";
import {
  APPLICATIONS_CHANGED_EVENT,
  getLiveNotificationsForStudent,
  getMergedStudentApplications,
} from "@/services/applicationStore";
import type { Notification } from "@/types/notification";

export function useNotifications() {
  const store = useNotificationStore();
  const user = useAuthStore((s) => s.user);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const onChanged = () => setRevision((r) => r + 1);
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, onChanged);
  }, []);

  useEffect(() => {
    if (!user) return;
    const studentApps = getMergedStudentApplications(`s_${user.id}`, user.email);
    const liveNotifications = getLiveNotificationsForStudent({
      userId: user.id,
      studentId: `s_${user.id}`,
      email: user.email,
      applications: studentApps,
    });

    const userNotifications = mockNotifications.filter(
      (n: Notification) => n.userId === user.id
    );
    const seenIds = new Set(liveNotifications.map((n) => n.id));
    store.setNotifications([
      ...liveNotifications,
      ...userNotifications.filter((n) => !seenIds.has(n.id)),
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.email, revision]);

  return {
    notifications: store.notifications,
    unreadCount: store.unreadCount,
    markAsRead: store.markAsRead,
    markAllAsRead: store.markAllAsRead,
  };
}
