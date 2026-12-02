"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CompanySidebar } from "@/components/company/CompanySidebar";
import { CompanyTopbar } from "@/components/company/CompanyTopbar";
import { ROLE_HOME } from "@/lib/permissions";
import { useAuthStore } from "@/store/authStore";

interface CompanyLayoutProps {
  children: React.ReactNode;
}

export default function CompanyLayout({ children }: CompanyLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (user && user.role && user.role !== "company") {
      router.replace(ROLE_HOME[user.role]);
    }
  }, [user, router]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <CompanyTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden relative isolate">
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute top-0 left-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[120px] -z-10" />

        <div className="hidden lg:flex">
          <CompanySidebar />
        </div>

        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="relative z-50 flex h-full">
              <CompanySidebar />
            </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto bg-background">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
