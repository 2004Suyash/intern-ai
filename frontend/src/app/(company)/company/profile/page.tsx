"use client";

import { useState } from "react";
import {
  BuildingIcon,
  CameraIcon,
  CheckIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UsersIcon,
  XIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AvatarPickerDialog } from "@/features/student/profile/AvatarPickerDialog";
import { useCompany } from "@/hooks/useCompany";
import { initials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Company } from "@/types/company";

const COMPANY_SIZES = ["1-10", "11-50", "51-200", "201-500", "500+"];

interface CompanyDraft {
  companyName: string;
  sector: string;
  phone: string;
  website: string;
  city: string;
  state: string;
  address: string;
  employeeCount: string;
  establishedYear: number;
  description: string;
}

function buildDraft(company: Company): CompanyDraft {
  return {
    companyName: company.companyName || "",
    sector: company.sector || "Software Development",
    phone: company.phone || "",
    website: company.website || "",
    city: company.city || "",
    state: company.state || "",
    address: company.address || "",
    employeeCount: company.employeeCount || "51-200",
    establishedYear: company.establishedYear || 2018,
    description: company.description || "",
  };
}

export default function CompanyProfilePage() {
  const { company, stats, internships, updateAvatar, updateProfile } = useCompany();
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [draft, setDraft] = useState<CompanyDraft | null>(null);

  if (!company) return <EmptyState title="Company profile not found" />;

  const totalListings = company.totalInternships ?? internships.length;
  const activeListings = company.activeInternships ?? stats.activeInternships;
  const totalSeats = company.totalSeats ?? stats.availableSeats;
  const allocatedSeats = company.allocatedSeats ?? stats.allocatedCount;

  const handleStartEdit = () => {
    setDraft(buildDraft(company));
    setSavedBanner(false);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setDraft(null);
  };

  const handleSaveEdit = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      await updateProfile({
        companyName: draft.companyName.trim() || company.companyName,
        sector: draft.sector.trim() || company.sector,
        phone: draft.phone.trim(),
        website: draft.website.trim(),
        city: draft.city.trim(),
        state: draft.state.trim(),
        address: draft.address.trim(),
        employeeCount: draft.employeeCount,
        establishedYear: Number(draft.establishedYear) || company.establishedYear,
        description: draft.description.trim(),
      });
      setIsEditing(false);
      setDraft(null);
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Company Profile">
        <div className="flex items-center gap-2">
          {savedBanner && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <CheckIcon className="size-3.5" />
              Saved
            </span>
          )}

          {isEditing ? (
            <>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCancelEdit}
                disabled={saving}
                className="gap-1.5 rounded-xl"
              >
                <XIcon className="size-3.5" />
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleSaveEdit}
                disabled={saving}
                className="gap-1.5 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <CheckIcon className="size-3.5" />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              size="sm"
              onClick={handleStartEdit}
              className="gap-2 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <PencilIcon className="size-3.5" />
              Edit Profile
            </Button>
          )}
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column — Company Identity & Capacity */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => setAvatarDialogOpen(true)}
                className="group relative mb-4 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                aria-label="Change company avatar"
              >
                <Avatar className="size-24 ring-2 ring-border transition-all group-hover:ring-primary/60">
                  {company.logo && (
                    <AvatarImage src={company.logo} alt={company.companyName} />
                  )}
                  <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                    {initials(company.companyName)}
                  </AvatarFallback>
                </Avatar>
                <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <CameraIcon className="size-5 text-white" />
                </span>
                <span className="absolute bottom-0 right-0 flex size-7 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground shadow-sm">
                  <CameraIcon className="size-3.5" />
                </span>
              </button>

              {isEditing && draft ? (
                <div className="w-full space-y-2.5 text-left">
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">Company Name</Label>
                    <Input
                      value={draft.companyName}
                      onChange={(e) => setDraft({ ...draft, companyName: e.target.value })}
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">Industry / Sector</Label>
                    <Input
                      value={draft.sector}
                      onChange={(e) => setDraft({ ...draft, sector: e.target.value })}
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-semibold text-foreground">
                    {company.companyName}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">{company.sector}</p>
                  <div className="mt-3">
                    <StatusBadge status={company.verificationStatus} />
                  </div>
                </>
              )}
            </div>

            <div className="my-5 h-px bg-border/60" />

            {isEditing && draft ? (
              <div className="space-y-2.5 text-xs">
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Email</Label>
                  <Input
                    value={company.email}
                    disabled
                    className="h-8 rounded-lg text-xs opacity-70"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Phone</Label>
                  <Input
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Website</Label>
                  <Input
                    value={draft.website}
                    onChange={(e) => setDraft({ ...draft, website: e.target.value })}
                    placeholder="https://company.com"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">City</Label>
                    <Input
                      value={draft.city}
                      onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">State</Label>
                    <Input
                      value={draft.state}
                      onChange={(e) => setDraft({ ...draft, state: e.target.value })}
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">Established</Label>
                    <Input
                      type="number"
                      min={1900}
                      max={2035}
                      value={draft.establishedYear}
                      onChange={(e) =>
                        setDraft({ ...draft, establishedYear: Number(e.target.value) })
                      }
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">Team Size</Label>
                    <select
                      value={draft.employeeCount}
                      onChange={(e) => setDraft({ ...draft, employeeCount: e.target.value })}
                      className="h-8 w-full rounded-lg border border-input bg-background px-2 text-xs text-foreground"
                    >
                      {COMPANY_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          {sz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <MailIcon className="size-3.5 shrink-0 text-primary/80" />
                  <span className="truncate text-foreground">{company.email}</span>
                </div>
                {company.phone && (
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <PhoneIcon className="size-3.5 shrink-0 text-primary/80" />
                    <span className="text-foreground">{company.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <MapPinIcon className="size-3.5 shrink-0 text-primary/80" />
                  <span className="text-foreground">
                    {company.city}, {company.state}
                  </span>
                </div>
                {company.website && (
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <GlobeIcon className="size-3.5 shrink-0 text-primary/80" />
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-primary hover:underline"
                    >
                      {company.website}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <UsersIcon className="size-3.5 shrink-0 text-primary/80" />
                  <span className="text-foreground">{company.employeeCount} employees</span>
                </div>
                {company.establishedYear && (
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <BuildingIcon className="size-3.5 shrink-0 text-primary/80" />
                    <span className="text-foreground">Est. {company.establishedYear}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Placement Capacity */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Placement Capacity
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Openings</span>
                <span className="font-semibold text-foreground">{totalListings}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Active Roles</span>
                <span className="font-semibold text-foreground">{activeListings}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Seats Allocated</span>
                <span className="font-semibold text-foreground">
                  {allocatedSeats} / {totalSeats}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — About, Address & Compliance */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-foreground">About Company</h3>
            {isEditing && draft ? (
              <div className="space-y-3">
                <Textarea
                  rows={4}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  placeholder="Briefly describe your company and internship culture..."
                  className="rounded-xl text-xs sm:text-sm"
                />
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Office Address</Label>
                  <Input
                    value={draft.address}
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                    placeholder="Street, City, Pin Code"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {company.description || "No company description added yet."}
                </p>
                {company.address && (
                  <p className="pt-1 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Address:</span> {company.address}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Compliance & Standards</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              {[
                {
                  title: "Minimum Stipend Verified",
                  detail: "Aligned with national apprenticeship stipend norms.",
                },
                {
                  title: "Smart Attendance Ready",
                  detail: "Supports QR and verified workplace check-ins.",
                },
                {
                  title: "Structured Mentorship",
                  detail: "Periodic candidate evaluations and credit reporting.",
                },
                {
                  title: "Fair Allocation Partner",
                  detail: "Participates in transparent quota-balanced matching.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={cn(
                    "rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-1"
                  )}
                >
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AvatarPickerDialog
        open={avatarDialogOpen}
        onOpenChange={setAvatarDialogOpen}
        currentAvatar={company.logo}
        fullName={company.companyName}
        onSave={updateAvatar}
      />
    </div>
  );
}
