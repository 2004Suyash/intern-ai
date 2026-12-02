"use client";

import { GraduationCapIcon } from "lucide-react";
import type { Student } from "@/types/student";

interface StudentDashboardHeroProps {
  student: Student;
}

export function StudentDashboardHero({ student }: StudentDashboardHeroProps) {
  const skillsCount = student.skills?.length ?? 0;
  const hasAcademic = Boolean(student.degree || student.branch);

  return (
    <div className="pb-4 border-b border-border/60">
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px] leading-tight">
        Welcome back, {student.fullName}
      </h1>

      {(hasAcademic || student.university || student.cgpa > 0 || skillsCount > 0) ? (
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
          {hasAcademic && (
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
              <GraduationCapIcon className="size-4 text-orange-500 shrink-0" />
              {[student.degree, student.branch].filter(Boolean).join(" in ")}
            </span>
          )}
          {student.university && (
            <>
              {hasAcademic && <span className="text-muted-foreground/40">·</span>}
              <span>{student.university}</span>
            </>
          )}
          {student.cgpa > 0 && (
            <>
              <span className="text-muted-foreground/40">·</span>
              <span className="font-medium text-foreground/85 tabular-nums">
                CGPA {student.cgpa.toFixed(1)}
              </span>
            </>
          )}
          {skillsCount > 0 && (
            <>
              <span className="text-muted-foreground/40">·</span>
              <span>{skillsCount} skills</span>
            </>
          )}
          {student.graduationYear > 0 && (
            <>
              <span className="text-muted-foreground/40">·</span>
              <span>Class of {student.graduationYear}</span>
            </>
          )}
        </p>
      ) : (
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
          Complete your profile and add your skills to unlock personalized internship matches.
        </p>
      )}
    </div>
  );
}
