"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { GoogleIcon } from "./GoogleIcon";
import { redirectToGoogleAuth } from "@/lib/googleAuth";
import type { UserRole } from "@/types/user";

interface GoogleAuthButtonProps {
  role: UserRole;
  actionType: "login" | "register";
  dividerText?: string;
  variant?: "light" | "dark";
  onError?: (err: string) => void;
  className?: string;
}

export function GoogleAuthButton({
  role,
  actionType,
  dividerText = "or",
  variant = "light",
  className = "",
}: GoogleAuthButtonProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  function handleClick() {
    setIsRedirecting(true);
    // Directly redirect to official accounts.google.com without any modal
    redirectToGoogleAuth({ role, actionType });
  }

  const isLight = variant === "light";

  return (
    <div className={`w-full ${className}`}>
      <button
        type="button"
        disabled={isRedirecting}
        onClick={handleClick}
        className={
          isLight
            ? "w-full h-10 flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-medium text-xs transition-colors shadow-xs cursor-pointer"
            : "w-full h-10.5 flex items-center justify-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#0b101b] hover:bg-white/[0.06] hover:border-slate-600 text-slate-100 font-medium text-xs transition-colors shadow-xs cursor-pointer"
        }
      >
        {isRedirecting ? (
          <Loader2 className="size-4 animate-spin text-orange-500" />
        ) : (
          <GoogleIcon className="size-4" />
        )}
        <span>
          {isRedirecting ? "Redirecting..." : "Continue with Google"}
        </span>
      </button>

      <div className="relative my-4 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className={`w-full border-t ${isLight ? "border-slate-200" : "border-white/[0.08]"}`} />
        </div>
        <span
          className={
            isLight
              ? "relative bg-white px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400"
              : "relative bg-[#0d1220] px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400"
          }
        >
          {dividerText}
        </span>
      </div>
    </div>
  );
}
