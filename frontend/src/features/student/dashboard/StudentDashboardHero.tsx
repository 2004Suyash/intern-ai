"use client";

import { GraduationCapIcon } from "lucide-react";
import type { Student } from "@/types/student";

interface StudentDashboardHeroProps {
  student: Student;
}

export function StudentDashboardHero({ student }: StudentDashboardHeroProps) {
  const skillsCount = student.skills?.length ?? 0;

  return (
    <div className="pb-4 border-b border-border/60">
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px] leading-tight">
        Welcome back, {student.fullName}
      </h1>

      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
          <GraduationCapIcon className="size-4 text-orange-500 shrink-0" />
          {student.degree} in {student.branch}
        </span>
        <span className="text-muted-foreground/40">·</span>
        <span>{student.university}</span>
        <span className="text-muted-foreground/40">·</span>
        <span className="font-medium text-foreground/85 tabular-nums">
          CGPA {student.cgpa ? student.cgpa.toFixed(1) : "—"}
        </span>
        {skillsCount > 0 && (
          <>
            <span className="text-muted-foreground/40">·</span>
            <span>{skillsCount} skills</span>
          </>
        )}
        <span className="text-muted-foreground/40">·</span>
        <span>Class of {student.graduationYear}</span>
      </p>
    </div>
  );
}
