"use client";

import {
  Building2Icon,
  CalendarIcon,
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FingerprintIcon,
  MapPinIcon,
  QrCodeIcon,
  RadioIcon,
  ScanFaceIcon,
  ShieldCheckIcon,
  XCircleIcon,
} from "lucide-react";
import { formatDate } from "@/lib/formatters";
import type { CheckIn } from "@/types/verification";

const STATUS_CONFIG: Record<string, { icon: React.ReactNode; badge: string; glow: string }> = {
  CheckedIn: {
    icon: <CheckCircle2Icon className="size-4 text-emerald-400" />,
    badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    glow: "shadow-[0_0_15px_rgba(16,185,129,0.15)]",
  },
  Pending: {
    icon: <ClockIcon className="size-4 text-amber-400" />,
    badge: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    glow: "shadow-[0_0_15px_rgba(245,158,11,0.15)]",
  },
  Failed: {
    icon: <XCircleIcon className="size-4 text-rose-400" />,
    badge: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    glow: "shadow-[0_0_15px_rgba(244,63,94,0.15)]",
  },
};

const METHOD_CONFIG: Record<string, { color: string; icon: React.ReactNode }> = {
  QR: {
    color: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    icon: <QrCodeIcon className="size-3.5" />,
  },
  RFID: {
    color: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    icon: <RadioIcon className="size-3.5" />,
  },
  Fingerprint: {
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: <FingerprintIcon className="size-3.5" />,
  },
  Face: {
    color: "bg-pink-500/15 text-pink-400 border-pink-500/30",
    icon: <ScanFaceIcon className="size-3.5" />,
  },
};

interface CheckInRecordCardProps {
  record: CheckIn;
  copiedId: string | null;
  onCopy: (id: string) => void;
}

export function CheckInRecordCard({ record: ci, copiedId, onCopy }: CheckInRecordCardProps) {
  const statusConfig = STATUS_CONFIG[ci.status] || STATUS_CONFIG.CheckedIn;
  const methodConfig = METHOD_CONFIG[ci.verificationMethod] || METHOD_CONFIG.QR;
  const verificationId = `TXN-CHK-${ci.id?.slice(0, 8).toUpperCase() || "7894A"}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl ${statusConfig.glow}`}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-1.5 ${
          ci.status === "CheckedIn"
            ? "bg-emerald-500"
            : ci.status === "Pending"
              ? "bg-amber-500"
              : "bg-rose-500"
        }`}
      />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3 flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/25 text-primary font-bold text-sm shrink-0">
              {ci.companyName?.slice(0, 2).toUpperCase() || "TN"}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-foreground tracking-tight truncate">
                  {ci.internshipTitle}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusConfig.badge}`}
                >
                  {statusConfig.icon}
                  {ci.status === "CheckedIn" ? "Checked In" : ci.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                <Building2Icon className="size-3.5 text-primary/70 shrink-0" />
                <span className="font-medium text-foreground/90">{ci.companyName}</span>
                <span>·</span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  ID: {verificationId}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy(verificationId)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  title="Copy Verification ID"
                >
                  {copiedId === verificationId ? (
                    <CheckIcon className="size-3 text-emerald-400" />
                  ) : (
                    <CopyIcon className="size-3" />
                  )}
                </button>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl border border-border/60 bg-muted/30 p-2.5">
              <span className="text-[11px] font-medium text-muted-foreground block">
                Check-in Date
              </span>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-foreground">
                <CalendarIcon className="size-3.5 text-primary shrink-0" />
                <span>{formatDate(ci.checkInDate)}</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-2.5">
              <span className="text-[11px] font-medium text-muted-foreground block">
                Time Recorded
              </span>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-foreground">
                <ClockIcon className="size-3.5 text-primary shrink-0" />
                <span>{ci.checkInTime} IST</span>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-2.5">
              <span className="text-[11px] font-medium text-muted-foreground block">
                Verification Method
              </span>
              <div className="mt-1 flex items-center gap-1">
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold ${methodConfig.color}`}
                >
                  {methodConfig.icon}
                  {ci.verificationMethod}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/30 p-2.5">
              <span className="text-[11px] font-medium text-muted-foreground block">
                Verified By
              </span>
              <div className="mt-1 text-xs font-semibold text-foreground truncate">
                {ci.verifiedBy || "HR Desk Automated"}
              </div>
            </div>
          </div>

          {ci.location && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPinIcon className="size-3.5 text-primary shrink-0" />
              <span>
                Workplace Location: <strong className="text-foreground">{ci.location}</strong>
              </span>
            </div>
          )}
        </div>

        <div className="lg:w-72 shrink-0">
          {ci.status === "CheckedIn" ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <ShieldCheckIcon className="size-4" />
                <span>Official Onboarding Active</span>
              </div>
              <p className="text-[11px] text-emerald-300/90 leading-relaxed">
                Your physical check-in has been validated. Attendance and stipend calculation are
                actively logging for this cycle.
              </p>
              <div className="pt-1 flex items-center justify-between text-[10px] text-emerald-400/80 font-mono">
                <span>HASH: 0x9f4a...8c2b</span>
                <span>LATENCY: 120ms</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                <ClockIcon className="size-4" />
                <span>Pending HR Counter-Verification</span>
              </div>
              <p className="text-[11px] text-amber-300/90 leading-relaxed">
                Please present your student ID or QR scan at the reception terminal upon workplace
                arrival.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
