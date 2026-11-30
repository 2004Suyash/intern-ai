"use client";

import {
  FingerprintIcon,
  QrCodeIcon,
  RadioIcon,
  ScanFaceIcon,
  SparklesIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const MODALITIES = [
  {
    method: "Dynamic QR Pass",
    desc: "Rotating OTP-embedded QR code generated in your mobile app for scanner portals.",
    icon: <QrCodeIcon className="size-6 text-blue-400" />,
    badge: "Instant Scan",
    speed: "< 250ms",
    bg: "hover:border-blue-500/40 hover:bg-blue-500/5",
  },
  {
    method: "Smart RFID Card",
    desc: "Tap your university NFC or corporate access card at the workplace entry turnstile.",
    icon: <RadioIcon className="size-6 text-purple-400" />,
    badge: "Contactless",
    speed: "< 100ms",
    bg: "hover:border-purple-500/40 hover:bg-purple-500/5",
  },
  {
    method: "Biometric Fingerprint",
    desc: "Optical or capacitive fingerprint authentication at authorized security desks.",
    icon: <FingerprintIcon className="size-6 text-emerald-400" />,
    badge: "High Assurance",
    speed: "< 400ms",
    bg: "hover:border-emerald-500/40 hover:bg-emerald-500/5",
  },
  {
    method: "3D Face Recognition",
    desc: "Infrared liveness detection terminal at office lobby entrances for zero touch.",
    icon: <ScanFaceIcon className="size-6 text-pink-400" />,
    badge: "AI Powered",
    speed: "< 300ms",
    bg: "hover:border-pink-500/40 hover:bg-pink-500/5",
  },
];

export function VerificationModalitiesGrid() {
  return (
    <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/80 dark:bg-[#0e1322]/80 backdrop-blur-md p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <h3 className="text-base font-bold text-foreground tracking-tight">
            Supported Multi-Modal Verification Channels
          </h3>
          <p className="text-xs text-muted-foreground">
            InternAI supports high-assurance biometric and contactless terminal standards at partner
            workplaces.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-primary font-medium">
          <SparklesIcon className="size-3.5" /> ISO/IEC 19794 Certified
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODALITIES.map((m) => (
          <div
            key={m.method}
            className={`rounded-2xl border border-border/70 dark:border-white/10 bg-background/50 p-4 transition-all duration-300 ${m.bg}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-card border border-border/80 shadow-sm">
                {m.icon}
              </div>
              <Badge variant="outline" className="text-[10px] font-semibold border-border">
                {m.badge}
              </Badge>
            </div>
            <h4 className="text-sm font-bold text-foreground">{m.method}</h4>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{m.desc}</p>
            <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">Auth Latency</span>
              <span className="font-mono font-semibold text-foreground">{m.speed}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-border/60 bg-muted/20 p-3 flex items-center justify-between flex-wrap gap-2 text-xs text-muted-foreground">
        <span>Need assistance with your corporate RFID badge or terminal registration?</span>
        <span className="font-semibold text-primary cursor-pointer hover:underline">
          Contact Company HR Desk →
        </span>
      </div>
    </div>
  );
}
