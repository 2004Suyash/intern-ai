"use client";

import { useState } from "react";
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  ChevronUpIcon,
  Code2Icon,
  FileSearchIcon,
  FileTextIcon,
  LightbulbIcon,
  Loader2Icon,
  MailIcon,
  XCircleIcon,
} from "lucide-react";
import type { ResumeAnalysisResult } from "@/types/student";

interface ResumeAtsDiagnosticsProps {
  analysis: ResumeAnalysisResult | null;
  hasFile: boolean;
  fileName: string | null;
  analyzing: boolean;
}

const SECTION_LABELS: Array<{ key: keyof ResumeAnalysisResult["sections"]; label: string }> = [
  { key: "summary", label: "Summary" },
  { key: "education", label: "Education" },
  { key: "experience", label: "Experience" },
  { key: "projects", label: "Projects" },
  { key: "skills", label: "Skills" },
  { key: "certifications", label: "Certifications" },
];

export function ResumeAtsDiagnostics({
  analysis,
  hasFile,
  fileName,
  analyzing,
}: ResumeAtsDiagnosticsProps) {
  const [showPreview, setShowPreview] = useState(false);

  if (analyzing) {
    return (
      <div className="rounded-2xl border border-border/80 bg-card p-12 text-center shadow-sm">
        <Loader2Icon className="mx-auto mb-3 size-8 animate-spin text-primary" />
        <h4 className="text-sm font-semibold text-foreground">Reading &amp; Analyzing Resume…</h4>
        <p className="mt-1 text-xs text-muted-foreground">
          Extracting text, sections, contact links, and skill keywords.
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="rounded-2xl border border-border/80 bg-card p-12 text-center shadow-sm">
        <FileSearchIcon className="mx-auto mb-3 size-9 text-primary/80" />
        <h4 className="text-sm font-semibold text-foreground">
          {hasFile ? `Analysis pending for "${fileName}"` : "No Resume Analyzed Yet"}
        </h4>
        <p className="mt-1.5 mx-auto max-w-md text-xs text-muted-foreground leading-relaxed">
          {hasFile
            ? "Click Analyze (or upload the file again) to extract its real text, detect skills, and calculate your ATS score."
            : "Upload a PDF or DOCX resume on the left to extract its actual contents and get an accurate ATS score."}
        </p>
      </div>
    );
  }

  if (!analysis.readableText) {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-card p-8 shadow-sm space-y-3">
        <div className="flex items-start gap-3">
          <AlertTriangleIcon className="mt-0.5 size-5 shrink-0 text-amber-500" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-foreground">
              Could not extract selectable text from {analysis.fileName}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {analysis.recommendations[0]?.text ||
                "This file appears to be a scanned image or uses custom non-Unicode font encoding. Export your resume as a standard text-based PDF (from Word, Google Docs, or Overleaf) or DOCX."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const breakdown = [
    { label: "Contact & Links", score: analysis.breakdown.contactAndLinks },
    { label: "Structure & Sections", score: analysis.breakdown.structureAndSections },
    { label: "Skills & Keywords", score: analysis.breakdown.skillsAndKeywords },
    { label: "Impact & Readability", score: analysis.breakdown.impactAndReadability },
  ];

  const contactItems = [
    { label: "Email", value: analysis.contact.email },
    { label: "Phone", value: analysis.contact.phone },
    { label: "LinkedIn", value: analysis.contact.linkedin },
    { label: "GitHub", value: analysis.contact.github },
  ];

  return (
    <>
      {/* ATS Score & Document Stats */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="relative flex size-16 shrink-0 items-center justify-center">
              <svg className="size-16 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-muted/50"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-primary"
                  strokeDasharray={`${analysis.overallScore}, 100`}
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-lg font-bold text-foreground">
                {analysis.overallScore}
              </span>
            </div>

            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                ATS Readiness Score
              </span>
              <h3 className="text-base font-semibold text-foreground">{analysis.ratingLabel}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {analysis.wordCount} words · {analysis.pageCount}{" "}
                {analysis.pageCount === 1 ? "page" : "pages"} · {analysis.bulletCount} bullets ·{" "}
                {analysis.actionVerbsCount} action verbs
              </p>
            </div>
          </div>

          <span className="self-start rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-semibold text-foreground sm:self-center">
            {analysis.overallScore} / 100
          </span>
        </div>

        <div className="grid gap-4 border-t border-border/60 pt-4 sm:grid-cols-2">
          {breakdown.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-semibold text-foreground">{item.score}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.score >= 80
                      ? "bg-emerald-500"
                      : item.score >= 55
                      ? "bg-primary"
                      : "bg-amber-500"
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info & Detected Sections */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-5">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <MailIcon className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Contact &amp; Links Found</h3>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-muted/20 px-3.5 py-2.5"
              >
                <span className="text-muted-foreground">{item.label}</span>
                {item.value ? (
                  <span className="flex items-center gap-1.5 truncate font-medium text-foreground">
                    <CheckCircle2Icon className="size-3.5 shrink-0 text-emerald-500" />
                    <span className="truncate">{item.value}</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <XCircleIcon className="size-3.5 shrink-0 text-rose-500/80" />
                    Not found
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border/60 pt-4">
          <p className="mb-2.5 text-xs font-medium text-muted-foreground">Sections Detected</p>
          <div className="flex flex-wrap gap-2">
            {SECTION_LABELS.map(({ key, label }) => {
              const found = analysis.sections[key];
              return (
                <span
                  key={key}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    found
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-border/70 bg-muted/30 text-muted-foreground"
                  }`}
                >
                  {found ? (
                    <CheckCircle2Icon className="size-3" />
                  ) : (
                    <XCircleIcon className="size-3 opacity-60" />
                  )}
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Skills & Quantified Metrics */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-5">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2Icon className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">
                Skills Found in Resume ({analysis.detectedSkills.length})
              </h3>
            </div>
          </div>

          {analysis.detectedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {analysis.detectedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-primary/20 bg-primary/8 px-2.5 py-1 text-xs font-medium text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              No recognized technical skill keywords were found in the extracted text.
            </p>
          )}
        </div>

        {analysis.metricsFound.length > 0 && (
          <div className="border-t border-border/60 pt-4">
            <p className="mb-2.5 text-xs font-medium text-muted-foreground">
              Quantified Metrics Detected
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.metricsFound.map((metric) => (
                <span
                  key={metric}
                  className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-xs font-semibold text-foreground"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>
        )}

        {analysis.textPreview && (
          <div className="border-t border-border/60 pt-4">
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <FileTextIcon className="size-3.5" />
              <span>{showPreview ? "Hide" : "View"} Extracted Resume Text</span>
              {showPreview ? (
                <ChevronUpIcon className="size-3.5" />
              ) : (
                <ChevronDownIcon className="size-3.5" />
              )}
            </button>
            {showPreview && (
              <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border/60 bg-muted/20 p-3.5 font-sans text-xs text-muted-foreground leading-relaxed">
                {analysis.textPreview}
                {analysis.textPreview.length >= 700 ? "…" : ""}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <LightbulbIcon className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Recommendations</h3>
        </div>

        {analysis.recommendations.length > 0 ? (
          <div className="divide-y divide-border/60 rounded-xl border border-border/60 bg-muted/15">
            {analysis.recommendations.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 px-4 py-3">
                <span
                  className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                    item.priority === "High"
                      ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {item.priority}
                </span>
                <p className="flex-1 text-xs text-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-emerald-600 dark:text-emerald-400">
            All key ATS checks passed — your resume includes contact info, clear sections, strong action verbs, and measurable results.
          </p>
        )}
      </div>
    </>
  );
}
