"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCapIcon, MenuIcon, XIcon } from "lucide-react";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { ROUTES } from "@/lib/constants";

const AUTH_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Portals", href: "/#portals" },
];

interface AuthNavbarProps {
  active?: "login" | "register";
}

export function AuthNavbar({ active = "login" }: AuthNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#06080f]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.35)]">
              <GraduationCapIcon size={17} />
            </div>
            <span className="text-base font-bold tracking-tight text-foreground dark:text-white">
              Intern
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 dark:from-orange-400 dark:to-amber-300 bg-clip-text text-transparent">
                AI
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {AUTH_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground dark:text-slate-400 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href={ROUTES.login}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
              active === "login"
                ? "border border-border bg-muted text-foreground dark:border-white/15 dark:bg-white/[0.09] dark:text-white"
                : "border border-border/70 bg-card text-muted-foreground hover:bg-muted hover:text-foreground dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
            }`}
          >
            Sign in
          </Link>
          <Link
            href={ROUTES.register}
            className={`rounded-xl px-4 py-2 text-xs font-semibold text-white transition-all ${
              active === "register"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 shadow-[0_4px_18px_rgba(249,115,22,0.35)]"
                : "bg-gradient-to-r from-orange-500 to-amber-500 shadow-[0_4px_16px_rgba(249,115,22,0.28)] hover:brightness-110"
            }`}
          >
            Create account
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-border bg-card p-2 text-muted-foreground hover:bg-muted hover:text-foreground dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
          >
            {open ? <XIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-card px-4 py-3 md:hidden space-y-2 dark:border-white/[0.08] dark:bg-[#080b14]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {AUTH_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 pt-2 border-t border-border dark:border-white/[0.08]">
            <Link
              href={ROUTES.login}
              onClick={() => setOpen(false)}
              className="flex-1 rounded-xl border border-border bg-muted/40 py-2 text-center text-xs font-semibold text-foreground hover:bg-muted dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
            >
              Sign in
            </Link>
            <Link
              href={ROUTES.register}
              onClick={() => setOpen(false)}
              className="flex-1 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-2 text-center text-xs font-semibold text-white"
            >
              Create account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
