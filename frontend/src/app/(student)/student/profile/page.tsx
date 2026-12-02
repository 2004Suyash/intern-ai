"use client";

import { useState } from "react";
import {
  BriefcaseIcon,
  CalendarIcon,
  CameraIcon,
  Code2Icon,
  CompassIcon,
  GraduationCapIcon,
  LinkIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LinkButton } from "@/components/ui/button";
import { AvatarPickerDialog } from "@/features/student/profile/AvatarPickerDialog";
import { useStudent } from "@/hooks/useStudent";
import { ROUTES } from "@/lib/constants";
import { formatCGPA, initials } from "@/lib/formatters";

export default function StudentProfilePage() {
  const { student, updateAvatar } = useStudent();
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);

  if (!student) return <EmptyState title="Profile not found" />;

  const skills = (student.skills ?? [])
    .map((skill) =>
      typeof skill === "string"
        ? skill
        : String((skill as { name?: string })?.name ?? "")
    )
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <PageHeader title="Student Profile">
        <LinkButton
          href={ROUTES.student.settings}
          size="sm"
          className="gap-2 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <PencilIcon className="size-3.5" />
          Edit Profile
        </LinkButton>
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

              <h2 className="text-lg font-semibold text-foreground">
                {student.fullName}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {student.degree || "B.Tech"} · {student.branch || "Computer Science"}
              </p>

              <div className="mt-3">
                <StatusBadge status={student.verificationStatus} />
              </div>
            </div>

            <div className="my-5 h-px bg-border/60" />

            {/* Clean Contact & Academic Info */}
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
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPinIcon className="size-3.5 shrink-0 text-primary/80" />
                <span className="text-foreground">
                  {student.city || "New Delhi"}, {student.state || "India"}
                </span>
              </div>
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
            <div className="mb-4 flex items-center gap-2">
              <GraduationCapIcon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Education</h3>
            </div>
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
          </div>

          {/* Skills & Interests */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-5">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Code2Icon className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Skills</h3>
              </div>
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
            </div>

            {student.interests && student.interests.length > 0 && (
              <div className="border-t border-border/60 pt-4">
                <p className="mb-2.5 text-xs font-medium text-muted-foreground">Interests</p>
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
              </div>
            )}
          </div>

          {/* Preferences */}
          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <CompassIcon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Preferences</h3>
            </div>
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
          </div>

          {/* Experience */}
          {student.previousInternships && student.previousInternships.length > 0 && (
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <BriefcaseIcon className="size-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Experience</h3>
              </div>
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
