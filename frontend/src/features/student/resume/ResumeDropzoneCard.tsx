"use client";

import { useRef, useState } from "react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  ExternalLinkIcon,
  FileTextIcon,
  Loader2Icon,
  SparklesIcon,
  UploadIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/formatters";
import type { StudentResumeData } from "@/types/student";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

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
      setValidationError("Unsupported format. Please upload a PDF or DOCX file.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setValidationError("File exceeds the 5 MB size limit.");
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
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={handleInputChange}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition-all backdrop-blur-md ${
          dragging
            ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
            : "border-border/80 dark:border-white/10 bg-card/85 dark:bg-[#0e1322]/85 hover:border-primary/50"
        }`}
      >
        <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/25 mb-3 shadow-inner">
          {uploading ? (
            <Loader2Icon className="size-6 animate-spin" />
          ) : (
            <UploadIcon className="size-6" />
          )}
        </div>

        <h4 className="text-sm font-bold text-foreground">
          {uploading ? "Uploading CV to AWS S3…" : "Upload or Drop Resume"}
        </h4>
        <p className="mt-1 text-xs text-muted-foreground">
          PDF or DOCX format (Max 5 MB)
        </p>

        {uploading && (
          <div className="mt-4 w-full max-w-[220px] space-y-1.5">
            <div className="h-2 w-full rounded-full bg-muted/50 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-[11px] font-mono text-primary font-semibold">
              {uploadProgress}% synced
            </p>
          </div>
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          className="mt-4 rounded-xl border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          {uploading ? "Uploading…" : hasUploadedResume ? "Replace CV" : "Browse Computer"}
        </Button>
      </div>

      {displayedError && (
        <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-400">
          <AlertCircleIcon className="size-4 shrink-0 mt-0.5" />
          <span>{displayedError}</span>
        </div>
      )}

      {uploadSuccess && !displayedError && (
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-400">
          <CheckCircle2Icon className="size-4 shrink-0 mt-0.5" />
          <span>{uploadSuccess}</span>
        </div>
      )}

      {loadingInitial ? (
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-5 flex items-center gap-3 text-xs text-muted-foreground">
          <Loader2Icon className="size-4 animate-spin text-primary" />
          <span>Loading your stored CV from MongoDB Atlas &amp; S3…</span>
        </div>
      ) : hasUploadedResume && resume ? (
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 backdrop-blur-md p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 shrink-0">
              <FileTextIcon className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-foreground">{resume.fileName}</p>
              <p className="text-xs text-muted-foreground">
                {resume.updatedAt
                  ? `Updated ${formatDateTime(resume.updatedAt)}`
                  : "Stored securely on AWS S3"}
              </p>
            </div>
          </div>

          {resume.previewUrl && (
            <a
              href={resume.previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-400 transition-all hover:bg-emerald-500/20"
            >
              <ExternalLinkIcon className="size-3.5" />
              <span>View / Download CV</span>
            </a>
          )}

          <div className="h-px bg-border/60" />

          <Button
            className="w-full gap-2 rounded-xl font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20 cursor-pointer"
            size="sm"
            onClick={onAnalyze}
            disabled={analyzing || uploading}
          >
            {analyzing ? (
              <>
                <Loader2Icon className="size-4 animate-spin" />
                <span>Analyzing Keywords &amp; Layout…</span>
              </>
            ) : (
              <>
                <SparklesIcon className="size-4" />
                <span>Re-Run AI Diagnostics</span>
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/80 dark:border-white/10 bg-card/90 dark:bg-[#0e1322]/90 p-5 text-xs text-muted-foreground text-center">
          No CV uploaded yet. Upload a PDF or DOCX above to store it on AWS S3 and unlock ATS diagnostics.
        </div>
      )}
    </div>
  );
}
