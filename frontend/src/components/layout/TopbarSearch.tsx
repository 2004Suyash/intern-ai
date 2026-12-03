"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ElementType } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, SearchIcon, XIcon } from "lucide-react";

export interface TopbarSearchItem {
  title: string;
  description: string;
  href: string;
  keywords: string[];
  category: string;
  icon: ElementType;
}

interface TopbarSearchProps {
  items: TopbarSearchItem[];
  placeholder: string;
  dropdownHeading: string;
  fallbackHref: string;
  fallbackActionLabel: (query: string) => string;
  emptyText?: (query: string) => string;
  FallbackIcon?: ElementType;
}

export function TopbarSearch({
  items,
  placeholder,
  dropdownHeading,
  fallbackHref,
  fallbackActionLabel,
  emptyText,
  FallbackIcon,
}: TopbarSearchProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return items
      .filter((item) => {
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchKeywords = item.keywords.some(
          (k) => k.toLowerCase().includes(q) || q.includes(k.toLowerCase())
        );
        return matchTitle || matchDesc || matchKeywords;
      })
      .slice(0, 6);
  }, [items, searchQuery]);

  const quickItems = useMemo(() => items.slice(0, 5), [items]);

  const navigateTo = (targetHref: string) => {
    setIsOpen(false);
    setSearchQuery("");
    router.push(targetHref);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;

    const exactMatch = items.find(
      (item) =>
        item.keywords.some((k) => k.toLowerCase() === q) || item.title.toLowerCase() === q
    );
    if (exactMatch) {
      navigateTo(exactMatch.href);
      return;
    }

    const partialMatch = items.find((item) =>
      item.keywords.some((k) => q.includes(k.toLowerCase()) || k.toLowerCase().includes(q))
    );
    if (partialMatch) {
      navigateTo(partialMatch.href);
      return;
    }

    navigateTo(`${fallbackHref}?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <div ref={containerRef} className="relative hidden md:flex items-center flex-1 max-w-lg mx-6">
      <form onSubmit={handleSearch} className="w-full">
        <div className="relative w-full">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={searchQuery}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsOpen(false);
                inputRef.current?.blur();
              }
            }}
            className="w-full h-9 pl-9 pr-14 rounded-xl border border-border/70 bg-muted/30 text-xs font-medium text-foreground placeholder:text-muted-foreground/75 transition-all focus:outline-none focus:bg-background focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 dark:bg-white/[0.04] dark:border-white/10 dark:focus:bg-white/[0.06]"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:inline-flex items-center rounded-md border border-border/80 bg-background/80 px-1.5 py-0.5 text-[10px] font-mono font-medium text-muted-foreground dark:border-white/10 dark:bg-white/[0.06]">
              Ctrl K
            </kbd>
          )}
        </div>
      </form>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border bg-popover p-2 shadow-xl dark:border-white/15 dark:bg-[#0d1220] dark:shadow-[0_20px_50px_rgba(0,0,0,0.75)] z-[99999] select-none animate-in fade-in-0 duration-150">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-mono flex items-center justify-between border-b border-border/60 dark:border-white/10 pb-1.5 mb-1.5">
            <span>{searchQuery.trim() ? dropdownHeading : "Quick Navigation"}</span>
            <span className="text-[9px] text-orange-600 dark:text-orange-400">
              {searchQuery.trim() ? "Press Enter ↵" : "Esc to close"}
            </span>
          </div>

          {(searchQuery.trim() ? filteredItems : quickItems).length > 0 ? (
            <div className="space-y-1">
              {(searchQuery.trim() ? filteredItems : quickItems).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    className="group flex w-full items-center justify-between rounded-xl p-2 text-left transition-all hover:bg-muted dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="size-8 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-muted-foreground truncate">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground uppercase shrink-0 dark:bg-white/[0.04]">
                      {item.category}
                    </span>
                  </button>
                );
              })}

              {searchQuery.trim() && FallbackIcon && (
                <button
                  type="button"
                  onClick={() =>
                    navigateTo(`${fallbackHref}?q=${encodeURIComponent(searchQuery.trim())}`)
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-dashed border-border/70 p-2 text-left hover:border-primary/50 hover:bg-primary/5 transition-all text-xs text-primary font-semibold cursor-pointer mt-1"
                >
                  <span className="flex items-center gap-2">
                    <FallbackIcon className="size-4" />
                    <span>{fallbackActionLabel(searchQuery)}</span>
                  </span>
                  <ArrowRightIcon className="size-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="p-3 text-center">
              {emptyText && (
                <p className="text-xs text-muted-foreground">{emptyText(searchQuery)}</p>
              )}
              <button
                type="button"
                onClick={() =>
                  navigateTo(`${fallbackHref}?q=${encodeURIComponent(searchQuery.trim())}`)
                }
                className="mt-2 text-xs font-bold text-primary hover:underline cursor-pointer"
              >
                {fallbackActionLabel(searchQuery)} →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
