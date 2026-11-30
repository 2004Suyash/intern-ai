"use client";

import { useEffect } from "react";
import { AlertTriangleIcon, RotateCcwIcon } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export default function StudentSectionError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Student portal error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl border border-border/80 bg-card/90 p-6 text-center space-y-4 shadow-xl">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
          <AlertTriangleIcon className="size-6" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-bold text-foreground">Unable to load this view</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {error?.message || "A temporary rendering issue occurred while loading your profile."}
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button onClick={reset} size="sm" className="gap-1.5">
            <RotateCcwIcon className="size-3.5" />
            Reload Section
          </Button>
          <LinkButton href={ROUTES.student.dashboard} variant="outline" size="sm">
            Back to Dashboard
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
