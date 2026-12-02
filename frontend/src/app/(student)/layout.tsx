"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StudentSidebar } from "@/components/student/StudentSidebar";
import { StudentTopbar } from "@/components/student/StudentTopbar";
import { ROLE_HOME } from "@/lib/permissions";
import { useAuthStore } from "@/store/authStore";

interface StudentLayoutProps {
  children: React.ReactNode;
}

export default function StudentLayout({ children }: StudentLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (user && user.role && user.role !== "student") {
      router.replace(ROLE_HOME[user.role]);
    }
  }, [user, router]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <StudentTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden relative isolate">
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute top-0 left-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[120px] -z-10" />

        {/* Desktop sidebar */}
        <div className="hidden lg:flex">
          <StudentSidebar />
        </div>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="relative z-50 flex h-full">
              <StudentSidebar />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
