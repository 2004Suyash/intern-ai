"use client";

import { useEffect, useState } from "react";
import { SparklesIcon } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ResumeAtsDiagnostics } from "@/features/student/resume/ResumeAtsDiagnostics";
import { ResumeDropzoneCard } from "@/features/student/resume/ResumeDropzoneCard";
import { studentApiService } from "@/services/api/studentApiService";
import type { StudentResumeData } from "@/types/student";

export default function ResumePage() {
  const [resume, setResume] = useState<StudentResumeData | null>(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadExistingResume() {
      try {
        const res = await studentApiService.getResume();
        if (active && res?.data) {
          setResume(res.data);
        }
      } catch {
        // Ignore initial load error if user is unauthenticated or backend offline
      } finally {
        if (active) setLoadingInitial(false);
      }
    }
    loadExistingResume();
    return () => {
      active = false;
    };
  }, []);

  async function handleFileSelected(file: File) {
    setUploading(true);
    setUploadProgress(20);
    setUploadError(null);
    setUploadSuccess(null);

    const progressTimer = setInterval(() => {
      setUploadProgress((prev) => (prev < 85 ? prev + 15 : prev));
    }, 250);

    try {
      const response = await studentApiService.uploadResume(file);
      clearInterval(progressTimer);
      setUploadProgress(100);
      setResume(response.data);
      setUploadSuccess(`Uploaded "${response.data.fileName}" to AWS S3 successfully.`);
      setAnalyzed(false);
    } catch (err: unknown) {
      clearInterval(progressTimer);
      setUploadProgress(0);
      const message =
        err instanceof Error ? err.message : "Failed to upload resume. Please try again.";
      setUploadError(message);
    } finally {
      setUploading(false);
    }
  }

  function handleAnalyze() {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 1500);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume & ATS Diagnostics"
        description="Upload your CV securely to AWS S3 and optimize it with AI-driven ATS screening."
      />

      <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 shadow-xl shadow-primary/5 backdrop-blur-md">
        <div className="absolute -right-10 -top-10 size-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-md">
              <SparklesIcon className="size-3.5 text-primary" />
              <span>Deep Semantic ATS Parser v3.2</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Maximize Interview Shortlists with AI Feedback
            </h2>
            <p className="max-w-2xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Your CV is encrypted and stored in private AWS S3 storage with temporary presigned
              access links while our parser screens keyword density, structure, and readability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              S3 Cloud Storage Active
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ResumeDropzoneCard
          resume={resume}
          loadingInitial={loadingInitial}
          uploading={uploading}
          uploadProgress={uploadProgress}
          uploadError={uploadError}
          uploadSuccess={uploadSuccess}
          analyzing={analyzing}
          onFileSelected={handleFileSelected}
          onAnalyze={handleAnalyze}
        />

        <div className="space-y-5 lg:col-span-2">
          <ResumeAtsDiagnostics analyzed={analyzed} />
        </div>
      </div>
    </div>
  );
}
