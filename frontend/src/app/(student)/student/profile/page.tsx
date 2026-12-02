"use client";

import { useState } from "react";
import {
  BriefcaseIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  Code2Icon,
  CompassIcon,
  GraduationCapIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AvatarPickerDialog } from "@/features/student/profile/AvatarPickerDialog";
import { TagInput } from "@/features/student/profile/TagInput";
import { useStudent } from "@/hooks/useStudent";
import { formatCGPA, initials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Education } from "@/types/education";
import type { PreviousInternship, Student, WorkMode } from "@/types/student";

const WORK_MODES: WorkMode[] = ["Remote", "Hybrid", "On-site"];

interface ProfileDraft {
  fullName: string;
  phone: string;
  city: string;
  state: string;
  degree: string;
  branch: string;
  graduationYear: number;
  linkedinUrl: string;
  githubUrl: string;
  education: Education[];
  skills: string[];
  interests: string[];
  preferredLocations: string[];
  preferredSectors: string[];
  workMode: WorkMode;
  previousInternships: PreviousInternship[];
}

function normalizeSkillNames(skills: Student["skills"]): string[] {
  return (skills ?? [])
    .map((skill) =>
      typeof skill === "string"
        ? skill
        : String((skill as { name?: string })?.name ?? "")
    )
    .filter(Boolean);
}

function buildDraft(student: Student): ProfileDraft {
  return {
    fullName: student.fullName || "",
    phone: student.phone || "",
    city: student.city || "",
    state: student.state || "",
    degree: student.degree || "B.Tech",
    branch: student.branch || "Computer Science",
    graduationYear: student.graduationYear || 2026,
    linkedinUrl: student.linkedinUrl || "",
    githubUrl: student.githubUrl || "",
    education: (student.education ?? []).map((edu) => ({ ...edu })),
    skills: normalizeSkillNames(student.skills),
    interests: [...(student.interests ?? [])],
    preferredLocations: [...(student.preferredLocations ?? [])],
    preferredSectors: [...(student.preferredSectors ?? [])],
    workMode: student.workMode || "Hybrid",
    previousInternships: (student.previousInternships ?? []).map((exp) => ({ ...exp })),
  };
}

export default function StudentProfilePage() {
  const { student, updateAvatar, updateProfile } = useStudent();
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [draft, setDraft] = useState<ProfileDraft | null>(null);

  if (!student) return <EmptyState title="Profile not found" />;

  const skills = normalizeSkillNames(student.skills);

  const handleStartEdit = () => {
    setDraft(buildDraft(student));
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
      const cleanedEducation = draft.education.filter(
        (edu) => edu.degree.trim() && edu.institution.trim()
      );
      const cleanedExperience = draft.previousInternships.filter(
        (exp) => exp.role.trim() && exp.company.trim()
      );

      await updateProfile({
        fullName: draft.fullName.trim() || student.fullName,
        phone: draft.phone.trim(),
        city: draft.city.trim(),
        state: draft.state.trim(),
        degree: draft.degree.trim(),
        branch: draft.branch.trim(),
        graduationYear: Number(draft.graduationYear) || student.graduationYear,
        linkedinUrl: draft.linkedinUrl.trim(),
        githubUrl: draft.githubUrl.trim(),
        education: cleanedEducation,
        skills: draft.skills,
        interests: draft.interests,
        preferredLocations: draft.preferredLocations,
        preferredSectors: draft.preferredSectors,
        workMode: draft.workMode,
        previousInternships: cleanedExperience,
      });

      setIsEditing(false);
      setDraft(null);
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const updateEdu = (index: number, patch: Partial<Education>) => {
    if (!draft) return;
    const next = draft.education.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    setDraft({ ...draft, education: next });
  };

  const addEdu = () => {
    if (!draft) return;
    setDraft({
      ...draft,
      education: [
        ...draft.education,
        {
          id: `edu_${Date.now()}`,
          degree: "",
          institution: "",
          branch: draft.branch || "Computer Science",
          cgpa: 8.0,
          startYear: 2022,
          endYear: null,
          isCurrently: true,
        },
      ],
    });
  };

  const removeEdu = (index: number) => {
    if (!draft) return;
    setDraft({
      ...draft,
      education: draft.education.filter((_, idx) => idx !== index),
    });
  };

  const updateExp = (index: number, patch: Partial<PreviousInternship>) => {
    if (!draft) return;
    const next = draft.previousInternships.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    setDraft({ ...draft, previousInternships: next });
  };

  const addExp = () => {
    if (!draft) return;
    setDraft({
      ...draft,
      previousInternships: [
        ...draft.previousInternships,
        {
          id: `exp_${Date.now()}`,
          role: "",
          company: "",
          duration: "2 months",
          year: new Date().getFullYear(),
          description: "",
        },
      ],
    });
  };

  const removeExp = (index: number) => {
    if (!draft) return;
    setDraft({
      ...draft,
      previousInternships: draft.previousInternships.filter((_, idx) => idx !== index),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Student Profile">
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
        {/* Left Column — Identity & Completeness */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
            {/* Interactive Dynamic Avatar */}
            <div className="flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => setAvatarDialogOpen(true)}
                className="group relative mb-4 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                aria-label="Change profile avatar"
              >
                <Avatar className="size-24 ring-2 ring-border transition-all group-hover:ring-primary/60">
                  {student.avatar && (
                    <AvatarImage src={student.avatar} alt={student.fullName} />
                  )}
                  <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                    {initials(student.fullName)}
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
                    <Label className="text-[11px] text-muted-foreground">Full Name</Label>
                    <Input
                      value={draft.fullName}
                      onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[11px] text-muted-foreground">Degree</Label>
                      <Input
                        value={draft.degree}
                        onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
                        className="h-8 rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px] text-muted-foreground">Branch</Label>
                      <Input
                        value={draft.branch}
                        onChange={(e) => setDraft({ ...draft, branch: e.target.value })}
                        className="h-8 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-semibold text-foreground">
                    {student.fullName}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {student.degree || "B.Tech"} · {student.branch || "Computer Science"}
                  </p>
                  <div className="mt-3">
                    <StatusBadge status={student.verificationStatus} />
                  </div>
                </>
              )}
            </div>

            <div className="my-5 h-px bg-border/60" />

            {/* Contact & Location Info */}
            {isEditing && draft ? (
              <div className="space-y-2.5 text-xs">
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Email</Label>
                  <Input
                    value={student.email}
                    disabled
                    className="h-8 rounded-lg text-xs opacity-70"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Phone</Label>
                  <Input
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">City</Label>
                    <Input
                      value={draft.city}
                      onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                      placeholder="Enter city"
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px] text-muted-foreground">State</Label>
                    <Input
                      value={draft.state}
                      onChange={(e) => setDraft({ ...draft, state: e.target.value })}
                      placeholder="Enter state"
                      className="h-8 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">Graduation Year</Label>
                  <Input
                    type="number"
                    min={2000}
                    max={2035}
                    value={draft.graduationYear}
                    onChange={(e) =>
                      setDraft({ ...draft, graduationYear: Number(e.target.value) })
                    }
                    placeholder="Enter graduation year"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
                <div className="my-3 h-px bg-border/60" />
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">LinkedIn URL</Label>
                  <Input
                    value={draft.linkedinUrl}
                    onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                    placeholder="Enter LinkedIn profile URL"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px] text-muted-foreground">GitHub URL</Label>
                  <Input
                    value={draft.githubUrl}
                    onChange={(e) => setDraft({ ...draft, githubUrl: e.target.value })}
                    placeholder="Enter GitHub profile URL"
                    className="h-8 rounded-lg text-xs"
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <MailIcon className="size-3.5 shrink-0 text-primary/80" />
                    <span className="truncate text-foreground">{student.email}</span>
                  </div>
                  {student.phone && (
                    <div className="flex items-center gap-2.5 text-muted-foreground">
                      <PhoneIcon className="size-3.5 shrink-0 text-primary/80" />
                      <span className="text-foreground">{student.phone}</span>
                    </div>
                  )}
                  {(student.city || student.state) && (
                    <div className="flex items-center gap-2.5 text-muted-foreground">
                      <MapPinIcon className="size-3.5 shrink-0 text-primary/80" />
                      <span className="text-foreground">
                        {[student.city, student.state].filter(Boolean).join(", ")}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <CalendarIcon className="size-3.5 shrink-0 text-primary/80" />
                    <span className="text-foreground">
                      Class of {student.graduationYear || 2026}
                    </span>
                  </div>
                </div>

                {(student.linkedinUrl || student.githubUrl) && (
                  <>
                    <div className="my-5 h-px bg-border/60" />
                    <div className="flex flex-wrap justify-center gap-2">
                      {student.linkedinUrl && (
                        <a
                          href={student.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/50 transition-colors"
                        >
                          <LinkIcon className="size-3" /> LinkedIn
                        </a>
                      )}
                      {student.githubUrl && (
                        <a
                          href={student.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/50 transition-colors"
                        >
                          <LinkIcon className="size-3" /> GitHub
                        </a>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Minimal Profile Completeness */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Profile Completion</span>
              <span className="font-semibold text-foreground">{student.profileCompletion}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${student.profileCompletion}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column — Concise Profile Sections */}
        <div className="space-y-5 lg:col-span-2">
          {/* Education */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCapIcon className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Education</h3>
              </div>
              {isEditing && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addEdu}
                  className="h-7 gap-1 rounded-lg px-2.5 text-xs"
                >
                  <PlusIcon className="size-3.5" />
                  Add
                </Button>
              )}
            </div>

            {isEditing && draft ? (
              <div className="space-y-3">
                {draft.education.map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <Label className="text-[11px] text-muted-foreground">Degree</Label>
                        <Input
                          value={edu.degree}
                          onChange={(e) => updateEdu(idx, { degree: e.target.value })}
                          placeholder="Enter degree name"
                          className="h-8 rounded-lg text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] text-muted-foreground">Institution</Label>
                        <Input
                          value={edu.institution}
                          onChange={(e) => updateEdu(idx, { institution: e.target.value })}
                          placeholder="Enter institution name"
                          className="h-8 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="space-y-1">
                        <Label className="text-[11px] text-muted-foreground">CGPA</Label>
                        <Input
                          type="number"
                          step="0.01"
                          min={0}
                          max={10}
                          value={edu.cgpa}
                          onChange={(e) => updateEdu(idx, { cgpa: Number(e.target.value) })}
                          className="h-8 rounded-lg text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] text-muted-foreground">Start Year</Label>
                        <Input
                          type="number"
                          value={edu.startYear}
                          onChange={(e) => updateEdu(idx, { startYear: Number(e.target.value) })}
                          className="h-8 rounded-lg text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[11px] text-muted-foreground">End Year</Label>
                        <Input
                          type="number"
                          disabled={edu.isCurrently}
                          value={edu.isCurrently ? "" : (edu.endYear ?? "")}
                          placeholder={edu.isCurrently ? "Present" : "2026"}
                          onChange={(e) =>
                            updateEdu(idx, {
                              endYear: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                          className="h-8 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                        <input
                          type="checkbox"
                          checked={edu.isCurrently}
                          onChange={(e) =>
                            updateEdu(idx, {
                              isCurrently: e.target.checked,
                              endYear: e.target.checked ? null : edu.endYear,
                            })
                          }
                          className="rounded border-border"
                        />
                        Currently studying here
                      </label>
                      {draft.education.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEdu(idx)}
                          className="h-7 gap-1 px-2 text-xs text-destructive hover:text-destructive"
                        >
                          <Trash2Icon className="size-3.5" />
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {(student.education ?? []).map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="flex flex-col gap-2 rounded-xl border border-border/60 bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-foreground">{edu.degree}</h4>
                        {edu.isCurrently && (
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground sm:text-right">
                      <span>
                        CGPA <strong className="text-foreground">{formatCGPA(edu.cgpa || 0)}</strong>
                      </span>
                      <span>·</span>
                      <span>
                        {edu.startYear} – {edu.isCurrently ? "Present" : edu.endYear}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Skills & Interests */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-5">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Code2Icon className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Skills</h3>
              </div>
              {isEditing && draft ? (
                <TagInput
                  items={draft.skills}
                  onChange={(next) => setDraft({ ...draft, skills: next })}
                  placeholder="Add a skill (e.g. React, Python)..."
                  chipClassName="border-primary/20 bg-primary/8 text-primary"
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {skills.map((label, idx) => (
                    <span
                      key={`${label}-${idx}`}
                      className="rounded-lg border border-primary/20 bg-primary/8 px-2.5 py-1 text-xs font-medium text-primary"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {(isEditing || (student.interests && student.interests.length > 0)) && (
              <div className="border-t border-border/60 pt-4">
                <p className="mb-2.5 text-xs font-medium text-muted-foreground">Interests</p>
                {isEditing && draft ? (
                  <TagInput
                    items={draft.interests}
                    onChange={(next) => setDraft({ ...draft, interests: next })}
                    placeholder="Add an interest (e.g. AI/ML)..."
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {student.interests.map((interest, idx) => (
                      <span
                        key={`${interest}-${idx}`}
                        className="rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 text-xs text-foreground/90"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Preferences */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <CompassIcon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Preferences</h3>
            </div>

            {isEditing && draft ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Preferred Cities</Label>
                  <TagInput
                    items={draft.preferredLocations}
                    onChange={(next) => setDraft({ ...draft, preferredLocations: next })}
                    placeholder="Add city (e.g. Bengaluru, Remote)..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Sectors</Label>
                  <TagInput
                    items={draft.preferredSectors}
                    onChange={(next) => setDraft({ ...draft, preferredSectors: next })}
                    placeholder="Add sector (e.g. Software Development)..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Work Mode</Label>
                  <div className="flex flex-wrap gap-2">
                    {WORK_MODES.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDraft({ ...draft, workMode: mode })}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                          draft.workMode === mode
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:bg-muted/50"
                        )}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3 text-xs">
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium text-muted-foreground">
                    Preferred Cities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(student.preferredLocations ?? []).map((loc, idx) => (
                      <span
                        key={`${loc}-${idx}`}
                        className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium text-muted-foreground">
                    Sectors
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(student.preferredSectors ?? []).map((sec, idx) => (
                      <span
                        key={`${sec}-${idx}`}
                        className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[11px] font-medium text-muted-foreground">
                    Work Mode
                  </span>
                  <span className="inline-block rounded-md bg-muted px-2.5 py-0.5 text-xs font-semibold text-foreground">
                    {student.workMode}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Experience */}
          {(isEditing || (student.previousInternships && student.previousInternships.length > 0)) && (
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BriefcaseIcon className="size-4 text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">Experience</h3>
                </div>
                {isEditing && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addExp}
                    className="h-7 gap-1 rounded-lg px-2.5 text-xs"
                  >
                    <PlusIcon className="size-3.5" />
                    Add
                  </Button>
                )}
              </div>

              {isEditing && draft ? (
                <div className="space-y-3">
                  {draft.previousInternships.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No experience added yet. Click Add to include a past internship.
                    </p>
                  ) : (
                    draft.previousInternships.map((exp, idx) => (
                      <div
                        key={exp.id || idx}
                        className="rounded-xl border border-border/70 bg-muted/20 p-4 space-y-3"
                      >
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="space-y-1">
                            <Label className="text-[11px] text-muted-foreground">Role</Label>
                            <Input
                              value={exp.role}
                              onChange={(e) => updateExp(idx, { role: e.target.value })}
                              placeholder="Enter role title"
                              className="h-8 rounded-lg text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-[11px] text-muted-foreground">Company</Label>
                            <Input
                              value={exp.company}
                              onChange={(e) => updateExp(idx, { company: e.target.value })}
                              placeholder="Enter company name"
                              className="h-8 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="space-y-1">
                            <Label className="text-[11px] text-muted-foreground">Duration</Label>
                            <Input
                              value={exp.duration}
                              onChange={(e) => updateExp(idx, { duration: e.target.value })}
                              placeholder="3 months"
                              className="h-8 rounded-lg text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-[11px] text-muted-foreground">Year</Label>
                            <Input
                              type="number"
                              value={exp.year}
                              onChange={(e) => updateExp(idx, { year: Number(e.target.value) })}
                              className="h-8 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeExp(idx)}
                            className="h-7 gap-1 px-2 text-xs text-destructive hover:text-destructive"
                          >
                            <Trash2Icon className="size-3.5" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {student.previousInternships.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-foreground">{exp.role}</h4>
                        <span className="text-xs text-muted-foreground">{exp.year}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {exp.company} · {exp.duration}
                      </p>
                      {exp.description && (
                        <p className="pt-1 text-xs text-muted-foreground leading-relaxed">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <AvatarPickerDialog
        open={avatarDialogOpen}
        onOpenChange={setAvatarDialogOpen}
        currentAvatar={student.avatar}
        fullName={student.fullName}
        onSave={updateAvatar}
      />
    </div>
  );
}
