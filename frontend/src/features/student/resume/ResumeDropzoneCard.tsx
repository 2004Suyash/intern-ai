"use client";

import { useRef, useState } from "react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  CheckIcon,
  ExternalLinkIcon,
  FileTextIcon,
  Loader2Icon,
  SparklesIcon,
  UploadCloudIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/formatters";
import type { StudentResumeData } from "@/types/student";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const ATS_CHECKLIST = [
  "Section hierarchy & formatting",
  "Role & skill keyword coverage",
  "Quantified impact & links",
];

interface ResumeDropzoneCardProps {
  resume: StudentResumeData | null;
  loadingInitial: boolean;
  uploading: boolean;
  uploadProgress: number;
  uploadError: string | null;
  uploadSuccess: string | null;
  analyzing: boolean;
  onFileSelected: (file: File) => void;
  onAnalyze: () => void;
}

export function ResumeDropzoneCard({
  resume,
  loadingInitial,
  uploading,
  uploadProgress,
  uploadError,
  uploadSuccess,
  analyzing,
  onFileSelected,
  onAnalyze,
}: ResumeDropzoneCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  function validateAndForward(file?: File) {
    if (!file) return;
    setValidationError(null);

    const ext = file.name.split(".").pop()?.toLowerCase();
    const isAllowedExt = ext === "pdf" || ext === "docx";
    if (!ALLOWED_MIME_TYPES.has(file.type) && !isAllowedExt) {
      setValidationError("Please upload a PDF or DOCX file.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setValidationError("File size must be under 5 MB.");
      return;
    }

    onFileSelected(file);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    validateAndForward(file);
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndForward(file);
  }

  const displayedError = validationError || uploadError;
  const hasUploadedResume = Boolean(resume?.resumeKey && resume?.fileName);

  return (
    <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={handleInputChange}
      />

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Resume Document</h3>
        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
          PDF · DOCX
        </span>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-5 py-7 text-center transition-colors ${
          dragging
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/20 hover:border-primary/50"
        }`}
      >
        <div className="mb-3 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {uploading ? (
            <Loader2Icon className="size-5 animate-spin" />
          ) : (
            <UploadCloudIcon className="size-5" />
          )}
        </div>

        <p className="text-xs font-semibold text-foreground">
          {uploading ? "Uploading resume…" : "Drag & drop your resume"}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">Maximum file size 5 MB</p>

        {uploading && (
          <div className="mt-4 w-full max-w-[180px] space-y-1">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-[11px] font-medium text-muted-foreground">{uploadProgress}%</p>
          </div>
        )}

        <Button
          type="button"
          variant={hasUploadedResume ? "outline" : "default"}
          size="sm"
          disabled={uploading}
          className="mt-4 rounded-xl text-xs font-medium cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading ? "Uploading…" : hasUploadedResume ? "Replace File" : "Select File"}
        </Button>
      </div>

      {displayedError && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-400">
          <AlertCircleIcon className="mt-0.5 size-4 shrink-0" />
          <span>{displayedError}</span>
        </div>
      )}

      {uploadSuccess && !displayedError && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-600 dark:text-emerald-400">
          <CheckCircle2Icon className="mt-0.5 size-4 shrink-0" />
          <span>{uploadSuccess}</span>
        </div>
      )}

      <div className="h-px bg-border/60" />

      {/* Status / File Details */}
      {loadingInitial ? (
        <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
          <Loader2Icon className="size-4 animate-spin text-primary" />
          <span>Checking saved resume…</span>
        </div>
      ) : hasUploadedResume && resume ? (
        <div className="space-y-3.5">
          <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/20 p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileTextIcon className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-foreground">{resume.fileName}</p>
              <p className="text-[11px] text-muted-foreground">
                {resume.updatedAt ? `Updated ${formatDateTime(resume.updatedAt)}` : "Uploaded"}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {resume.previewUrl && (
              <a
                href={resume.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted/50"
              >
                <ExternalLinkIcon className="size-3.5" />
                View
              </a>
            )}
            <Button
              className="flex-1 gap-1.5 rounded-xl text-xs font-semibold bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
              size="sm"
              onClick={onAnalyze}
              disabled={analyzing || uploading}
            >
              {analyzing ? (
                <>
                  <Loader2Icon className="size-3.5 animate-spin" />
                  Analyzing…
                </>
              ) : (
                <>
                  <SparklesIcon className="size-3.5" />
                  Analyze
                </>
              )}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-muted-foreground">What we evaluate</p>
          <ul className="space-y-2">
            {ATS_CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-foreground/90">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckIcon className="size-2.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
