"use client";

import { CheckIcon } from "lucide-react";
import type { UserRole } from "@/types/user";

interface DemoCredentialsPanelProps {
  copied: UserRole | null;
  selectedRole: UserRole;
  onSelect: (role: UserRole) => void;
}

const DEMO_ROLES: { role: UserRole; label: string }[] = [
  { role: "student", label: "Student" },
  { role: "company", label: "Company" },
  { role: "admin", label: "Admin" },
];

export function DemoCredentialsPanel({
  copied,
  selectedRole,
  onSelect,
}: DemoCredentialsPanelProps) {
  return (
    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium text-slate-400">Demo fill:</span>
      <div className="flex items-center gap-1.5">
        {DEMO_ROLES.map(({ role, label }) => {
          const active = selectedRole === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onSelect(role)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                active
                  ? "border-orange-200 bg-orange-50 text-orange-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {copied === role && <CheckIcon className="size-3 text-emerald-600" />}
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
