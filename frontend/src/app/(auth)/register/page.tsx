"use client";

import { AuthBrandPanel } from "@/features/auth/AuthBrandPanel";
import { AuthNavbar } from "@/features/auth/AuthNavbar";
import { RegisterWorkspace } from "@/features/auth/RegisterWorkspace";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground dark:bg-[#06080f] dark:text-slate-100 overflow-x-hidden transition-colors">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(249,115,22,0.08),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(59,130,246,0.06),_transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(249,115,22,0.16),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(59,130,246,0.12),_transparent_50%)]" />
      <AuthNavbar active="register" />
      <main className="relative z-10 flex-1 w-full flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-[980px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          <div className="hidden lg:block lg:col-span-6">
            <AuthBrandPanel mode="register" />
          </div>
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <RegisterWorkspace />
          </div>
        </div>
      </main>
    </div>
  );
}
