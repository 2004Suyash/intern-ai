"use client";

import { useState } from "react";
import { QrCodeIcon } from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { mockCheckIns } from "@/data/verification";
import { useStudent } from "@/hooks/useStudent";
import { CheckInHeroBanner } from "@/features/student/check-in/CheckInHeroBanner";
import { CheckInMetricCards } from "@/features/student/check-in/CheckInMetricCards";
import { CheckInRecordCard } from "@/features/student/check-in/CheckInRecordCard";
import { VerificationModalitiesGrid } from "@/features/student/check-in/VerificationModalitiesGrid";

export default function CheckInPage() {
  const { checkIns: userCheckIns } = useStudent();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const rawRecords = userCheckIns && userCheckIns.length > 0 ? userCheckIns : mockCheckIns;
  const checkedIn = rawRecords.filter((c) => c.status === "CheckedIn").length;
  const pending = rawRecords.filter((c) => c.status === "Pending").length;
  const records =
    statusFilter === "all" ? rawRecords : rawRecords.filter((c) => c.status === statusFilter);

  const handleCopy = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Internship Check-In & Verification"
        description="Biometric, QR & Geofenced check-in records for official corporate onboarding."
      />

      <CheckInHeroBanner />

      <CheckInMetricCards
        checkedIn={checkedIn}
        pending={pending}
        total={rawRecords.length}
        statusFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />

      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2">
          {[
            { key: "all", label: `All Sessions (${rawRecords.length})`, activeClass: "bg-primary text-primary-foreground shadow-md shadow-primary/20" },
            { key: "CheckedIn", label: `Checked In (${checkedIn})`, activeClass: "bg-emerald-500 text-white shadow-md shadow-emerald-500/20" },
            { key: "Pending", label: `Pending (${pending})`, activeClass: "bg-amber-500 text-white shadow-md shadow-amber-500/20" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === tab.key
                  ? tab.activeClass
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-muted-foreground hidden sm:inline-block">
          Showing {records.length} of {rawRecords.length} records
        </span>
      </div>

      {records.length === 0 ? (
        <EmptyState
          icon={QrCodeIcon}
          title="No matching check-in records"
          description="Your verification history will appear here once authenticated."
        />
      ) : (
        <div className="space-y-4">
          {records.map((ci) => (
            <CheckInRecordCard key={ci.id} record={ci} copiedId={copiedId} onCopy={handleCopy} />
          ))}
        </div>
      )}

      <VerificationModalitiesGrid />
    </div>
  );
}
