"use client";

import { use, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  FileTextIcon,
  Loader2Icon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { useInternship } from "@/hooks/useInternships";
import { useStudent } from "@/hooks/useStudent";
import { ROUTES } from "@/lib/constants";
import { formatStipendRange } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import {
  APPLICATIONS_CHANGED_EVENT,
  hasStudentAppliedToInternship,
  submitApplicationWorkflow,
} from "@/services/applicationStore";
import type { ApplicantDetails, ExperienceLevel } from "@/types/application";
import type { Internship } from "@/types/internship";
import type { Student } from "@/types/student";

interface PageProps {
  params: Promise<{ id: string }>;
}

const INPUT_CLASS =
  "h-9 w-full rounded-lg border border-border bg-background/50 dark:bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-foreground/50 focus:bg-card focus:ring-2 focus:ring-ring/20";

const TEXTAREA_CLASS =
  "w-full rounded-lg border border-border bg-background/50 dark:bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-foreground/50 focus:bg-card focus:ring-2 focus:ring-ring/20";

function ApplyFormContent({
  student,
  internship,
}: {
  student: Student;
  internship: Internship;
}) {
  const router = useRouter();

  const [fullName, setFullName] = useState(student.fullName || "");
  const [email, setEmail] = useState(student.email || "");
  const [phone, setPhone] = useState(student.phone || "");
  const [degreeName, setDegreeName] = useState(student.degree || "B.Tech");
  const [branch, setBranch] = useState(student.branch || "Computer Science");
  const [university, setUniversity] = useState(student.university || "");
  const [cgpa, setCgpa] = useState(student.cgpa ? String(student.cgpa) : "");
  const [graduationYear, setGraduationYear] = useState(
    student.graduationYear ? String(student.graduationYear) : "2026"
  );
  const [linkedinUrl, setLinkedinUrl] = useState(student.linkedinUrl || "");
  const [githubUrl, setGithubUrl] = useState(student.githubUrl || "");
  const [experienceType, setExperienceType] = useState<ExperienceLevel>(
    (student.previousInternships?.length ?? 0) > 0 ? "Experienced" : "Fresher"
  );
  const [experienceSummary, setExperienceSummary] = useState(
    student.previousInternships
      ?.map((exp) => `${exp.role} at ${exp.company} (${exp.duration})`)
      .join("; ") || ""
  );
  const [skillsText, setSkillsText] = useState((student.skills || []).join(", "));
  const [coverLetter, setCoverLetter] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [alreadyApplied, setAlreadyApplied] = useState(() =>
    hasStudentAppliedToInternship(internship.id, student.id, student.email)
  );

  useEffect(() => {
    const sync = () => {
      setAlreadyApplied(hasStudentAppliedToInternship(internship.id, student.id, student.email));
    };
    window.addEventListener(APPLICATIONS_CHANGED_EVENT, sync);
    return () => window.removeEventListener(APPLICATIONS_CHANGED_EVENT, sync);
  }, [internship.id, student.id, student.email]);

  const parsedSkills = useMemo(
    () =>
      skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    [skillsText]
  );

  const existingCvName = student.resumeOriginalName || undefined;
  const existingCvUrl = student.previewUrl || student.resumeUrl || undefined;

  function toggleSuggestedSkill(skill: string) {
    const exists = parsedSkills.some((s) => s.toLowerCase() === skill.toLowerCase());
    if (exists) {
      setSkillsText(parsedSkills.filter((s) => s.toLowerCase() !== skill.toLowerCase()).join(", "));
    } else {
      setSkillsText([...parsedSkills, skill].join(", "));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your full name, email address, and phone number.");
      return;
    }
    if (!degreeName.trim() || !branch.trim() || !university.trim()) {
      setError("Please complete your degree, field of study, and university name.");
      return;
    }
    if (experienceType === "Experienced" && !experienceSummary.trim()) {
      setError("Please describe your previous work or internship experience.");
      return;
    }
    if (!cvFile && !existingCvName) {
      setError("Please upload your resume or CV before submitting.");
      return;
    }

    const details: ApplicantDetails = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      degreeName: degreeName.trim(),
      branch: branch.trim(),
      university: university.trim(),
      cgpa: Number(cgpa) || 0,
      graduationYear: Number(graduationYear) || 2026,
      linkedinUrl: linkedinUrl.trim(),
      githubUrl: githubUrl.trim(),
      experienceType,
      experienceSummary: experienceType === "Experienced" ? experienceSummary.trim() : "",
      skills: parsedSkills,
      cvFileName: cvFile?.name || existingCvName,
      cvUrl: cvFile ? undefined : existingCvUrl,
      coverLetter: coverLetter.trim() || undefined,
    };

    try {
      setSubmitting(true);
      const created = await submitApplicationWorkflow({
        student,
        internship,
        details,
        cvFile,
      });
      router.push(`${ROUTES.student.applications}/${created.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5 pb-12">
      {/* Top-left Back Button aligned close to sidebar */}
      <div>
        <Link
          href={`${ROUTES.student.internships}/${internship.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-border transition-colors shadow-2xs"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to role details</span>
        </Link>
      </div>

      {/* Centered Application Container */}
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Header */}
        <div className="space-y-1 border-b border-border/70 pb-5">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            {internship.title}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {internship.companyName} · {internship.city} ({internship.workMode}) ·{" "}
            {formatStipendRange(internship.stipendMin, internship.stipendMax)}/month
          </p>
        </div>

      {alreadyApplied ? (
        <div className="rounded-xl border border-border bg-card p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <CheckCircle2Icon className="size-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <h2 className="text-sm font-semibold text-foreground">Application submitted</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  You have already applied for this position at {internship.companyName}.
                </p>
              </div>
            </div>
            <StatusBadge status={alreadyApplied.status} />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href={`${ROUTES.student.applications}/${alreadyApplied.id}`}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-orange-500 px-4 text-xs font-medium text-white hover:bg-orange-600 transition-colors"
            >
              View application
            </Link>
            <Link
              href={ROUTES.student.internships}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-card px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors"
            >
              Browse other internships
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-card shadow-xs divide-y divide-border"
        >
          {error && (
            <div className="px-6 py-3.5 bg-rose-500/5">
              <p className="text-xs sm:text-sm font-medium text-rose-600 dark:text-rose-400">
                {error}
              </p>
            </div>
          )}

          {/* Personal Information */}
          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Personal information</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                How the hiring team can contact you regarding your application.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-foreground block">Full name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">Phone number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Education</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Your current degree and academic background.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">Degree</label>
                <input
                  type="text"
                  required
                  value={degreeName}
                  onChange={(e) => setDegreeName(e.target.value)}
                  placeholder="B.Tech, M.Tech, BCA"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">
                  Field of study
                </label>
                <input
                  type="text"
                  required
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="Computer Science"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-foreground block">
                  University / College
                </label>
                <input
                  type="text"
                  required
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="Institute or university name"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">
                  CGPA (out of 10)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="8.5"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">
                  Graduation year
                </label>
                <input
                  type="number"
                  min="2020"
                  max="2035"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  placeholder="2026"
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Experience & Profiles */}
          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Experience &amp; profiles
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Share your work experience, skills, and portfolio links.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">LinkedIn URL</label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">GitHub URL</label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/username"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground block">Experience level</label>
              <div className="inline-flex rounded-lg border border-border bg-muted/40 p-1">
                {(["Fresher", "Experienced"] as ExperienceLevel[]).map((level) => {
                  const active = experienceType === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperienceType(level)}
                      className={cn(
                        "rounded-md px-4 py-1.5 text-xs font-medium transition-all cursor-pointer",
                        active
                          ? "bg-card text-foreground shadow-2xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {experienceType === "Experienced" && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground block">
                  Previous experience summary
                </label>
                <textarea
                  rows={3}
                  value={experienceSummary}
                  onChange={(e) => setExperienceSummary(e.target.value)}
                  placeholder="Role, organization, duration, and key responsibilities"
                  className={TEXTAREA_CLASS}
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-medium text-foreground block">
                Technical skills
              </label>
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, TypeScript, Node.js, MongoDB"
                className={INPUT_CLASS}
              />
              {internship.requiredSkills.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground mr-1">Role skills:</span>
                  {internship.requiredSkills.map((skill) => {
                    const active = parsedSkills.some(
                      (s) => s.toLowerCase() === skill.toLowerCase()
                    );
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSuggestedSkill(skill)}
                        className={cn(
                          "rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer",
                          active
                            ? "border-foreground/30 bg-foreground text-background"
                            : "border-border bg-muted/30 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Resume / CV & Cover Note */}
          <div className="p-6 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Resume / CV</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Upload your latest resume in PDF, DOC, or DOCX format (up to 5 MB).
              </p>
            </div>

            {cvFile ? (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/20 px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FileTextIcon className="size-4 text-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                      {cvFile.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {(cvFile.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCvFile(null)}
                  aria-label="Remove selected CV"
                  className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-dashed border-border bg-muted/15 px-4 py-4 hover:border-foreground/40 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <UploadCloudIcon className="size-5 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                      {existingCvName
                        ? `Using saved resume: ${existingCvName}`
                        : "Upload your resume or CV"}
                    </p>
                    <p className="text-[11px] text-muted-foreground">PDF, DOC, or DOCX · Max 5 MB</p>
                  </div>
                </div>
                <span className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shrink-0 shadow-2xs">
                  Choose file
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 5 * 1024 * 1024) {
                      setError("File size must be 5 MB or less.");
                      return;
                    }
                    setError(null);
                    setCvFile(file);
                  }}
                />
              </label>
            )}

            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-medium text-foreground block">
                Additional note <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <textarea
                rows={3}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write a brief note to the hiring team..."
                className={TEXTAREA_CLASS}
              />
            </div>
          </div>

          {/* Submit Footer */}
          <div className="flex items-center justify-between gap-3 bg-muted/20 px-6 py-4">
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Review your details before submitting.
            </span>
            <div className="flex items-center gap-2.5 ml-auto">
              <Link
                href={`${ROUTES.student.internships}/${internship.id}`}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-card px-4 text-xs font-medium text-foreground hover:bg-muted transition-colors"
              >
                Cancel
              </Link>
              <Button
                type="submit"
                disabled={submitting}
                className="h-9 rounded-lg bg-orange-500 px-5 text-xs font-semibold text-white hover:bg-orange-600 transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2Icon className="size-3.5 mr-1.5 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit application</span>
                )}
              </Button>
            </div>
          </div>
        </form>
      )}
      </div>
    </div>
  );
}

export default function ApplyInternshipPage({ params }: PageProps) {
  const { id } = use(params);
  const internship = useInternship(id);
  const { student } = useStudent();

  if (!internship) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Link
          href={ROUTES.student.internships}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeftIcon className="size-3.5" />
          <span>Back to internships</span>
        </Link>
        <div className="rounded-xl border border-border bg-card shadow-xs">
          <EmptyState title="Internship not found" />
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card shadow-xs">
        <EmptyState
          title="Loading profile..."
          description="Preparing your application details."
        />
      </div>
    );
  }

  return <ApplyFormContent key={student.id} student={student} internship={internship} />;
}
