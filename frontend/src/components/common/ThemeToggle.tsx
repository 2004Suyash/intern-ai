"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useThemeStore } from "@/store/themeStore";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === "dark";

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative flex size-9 items-center justify-center rounded-xl border border-border/70 bg-background text-foreground transition-colors hover:border-orange-500/50 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:outline-none dark:border-white/10 dark:bg-white/[0.04] cursor-pointer",
        className
      )}
    >
      {isDark ? (
        <SunIcon className="size-4 text-amber-400" />
      ) : (
        <MoonIcon className="size-4 text-slate-700" />
      )}
    </button>
  );
}
