"use client";

import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { ResumeAtsDiagnostics } from "@/features/student/resume/ResumeAtsDiagnostics";
import { ResumeDropzoneCard } from "@/features/student/resume/ResumeDropzoneCard";
import { parseResumeBuffer, parseResumeFile } from "@/lib/resumeParser";
import { studentApiService } from "@/services/api/studentApiService";
import { useAuthStore } from "@/store/authStore";
import type { ResumeAnalysisResult, StudentResumeData } from "@/types/student";

function getCacheKey(userId?: string): string {
  return `internai_resume_cache_${userId || "guest"}`;
}

function readCachedResume(userId?: string): StudentResumeData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(getCacheKey(userId));
    return raw ? (JSON.parse(raw) as StudentResumeData) : null;
  } catch {
    return null;
  }
}

function writeCachedResume(userId: string | undefined, data: StudentResumeData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(getCacheKey(userId), JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export default function ResumePage() {
  const user = useAuthStore((s) => s.user);
  const selectedFileRef = useRef<File | null>(null);

  const [resume, setResume] = useState<StudentResumeData | null>(null);
  const [analysis, setAnalysis] = useState<ResumeAnalysisResult | null>(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadExistingResume() {
      const cached = readCachedResume(user?.id);
      if (cached && active) {
        setResume(cached);
        if (cached.analysis) setAnalysis(cached.analysis);
      }

      try {
        const res = await studentApiService.getResume();
        if (!active || !res?.data) return;

        const remote = res.data;
        let resolvedAnalysis = remote.analysis ?? null;

        // Match cached client-side analysis if same file name & backend doesn't have it yet
        if (!resolvedAnalysis && cached?.fileName === remote.fileName && cached.analysis) {
          resolvedAnalysis = cached.analysis;
        }

        // If a file exists on S3 with no stored analysis yet, try fetching and parsing its buffer
        if (!resolvedAnalysis && remote.previewUrl && remote.fileName) {
          try {
            const fileRes = await fetch(remote.previewUrl);
            if (fileRes.ok) {
              const buf = await fileRes.arrayBuffer();
              resolvedAnalysis = await parseResumeBuffer(buf, remote.fileName);
            }
          } catch {
            // S3 CORS or network error — user can re-upload to analyze
          }
        }

        if (!active) return;
        const merged: StudentResumeData = { ...remote, analysis: resolvedAnalysis };
        setResume(merged);
        setAnalysis(resolvedAnalysis);
        if (merged.fileName) writeCachedResume(user?.id, merged);
      } catch {
        // Offline/local mode keeps cached resume & analysis if available
      } finally {
        if (active) setLoadingInitial(false);
      }
    }

    loadExistingResume();
    return () => {
      active = false;
    };
  }, [user?.id]);

  async function handleFileSelected(file: File) {
    selectedFileRef.current = file;
    setUploading(true);
    setUploadProgress(20);
    setUploadError(null);
    setUploadSuccess(null);

    const progressTimer = setInterval(() => {
      setUploadProgress((prev) => (prev < 85 ? prev + 15 : prev));
    }, 250);

    try {
      const [localParsed, response] = await Promise.all([
        parseResumeFile(file).catch(() => null),
        studentApiService.uploadResume(file).catch((err) => ({ error: err })),
      ]);

      clearInterval(progressTimer);
      setUploadProgress(100);

      if ("error" in response) {
        const err = response.error as { statusCode?: number; code?: string; message?: string };
        // If backend/S3 is offline in local dev, still keep real local parsed analysis
        if (localParsed && (err?.code === "NETWORK_ERROR" || err?.statusCode === 503 || err?.statusCode === 500 || err?.statusCode === 401)) {
          const localResume: StudentResumeData = {
            resumeKey: `local_${Date.now()}`,
            fileName: file.name,
            updatedAt: new Date().toISOString(),
            previewUrl: null,
            analysis: localParsed,
          };
          setResume(localResume);
          setAnalysis(localParsed);
          writeCachedResume(user?.id, localResume);
          setUploadSuccess(`Analyzed "${file.name}" successfully.`);
          return;
        }
        throw err instanceof Error ? err : new Error(err?.message || "Failed to upload resume.");
      }

      const finalAnalysis = response.data.analysis ?? localParsed;
      const merged: StudentResumeData = { ...response.data, analysis: finalAnalysis };
      setResume(merged);
      setAnalysis(finalAnalysis);
      writeCachedResume(user?.id, merged);
      setUploadSuccess(`Uploaded & analyzed "${merged.fileName}" successfully.`);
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

  async function handleAnalyze() {
    setAnalyzing(true);
    setUploadError(null);
    try {
      if (selectedFileRef.current) {
        const parsed = await parseResumeFile(selectedFileRef.current);
        const updated: StudentResumeData = {
          ...(resume ?? {
            resumeKey: `local_${Date.now()}`,
            fileName: selectedFileRef.current.name,
            updatedAt: new Date().toISOString(),
            previewUrl: null,
          }),
          analysis: parsed,
        };
        setResume(updated);
        setAnalysis(parsed);
        writeCachedResume(user?.id, updated);
        return;
      }

      if (resume?.previewUrl && resume.fileName) {
        const fileRes = await fetch(resume.previewUrl);
        if (!fileRes.ok) throw new Error("Unable to fetch stored resume for re-analysis.");
        const buf = await fileRes.arrayBuffer();
        const parsed = await parseResumeBuffer(buf, resume.fileName);
        const updated: StudentResumeData = { ...resume, analysis: parsed };
        setResume(updated);
        setAnalysis(parsed);
        writeCachedResume(user?.id, updated);
        return;
      }

      const res = await studentApiService.getResume();
      if (res?.data?.analysis) {
        setResume(res.data);
        setAnalysis(res.data.analysis);
        writeCachedResume(user?.id, res.data);
      } else {
        setUploadError("Please re-upload your resume file so we can read and analyze its contents.");
      }
    } catch {
      setUploadError("Could not re-read the stored file. Please upload the file again to analyze.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Resume ATS" />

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
          <ResumeAtsDiagnostics
            analysis={analysis}
            hasFile={Boolean(resume?.fileName)}
            fileName={resume?.fileName ?? null}
            analyzing={analyzing}
          />
        </div>
      </div>
    </div>
  );
}
