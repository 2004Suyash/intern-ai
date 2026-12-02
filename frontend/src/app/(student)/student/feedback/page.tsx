"use client";

import { useState } from "react";
import {
  Building2Icon,
  CheckCircle2Icon,
  MessageSquareIcon,
  SendIcon,
  StarIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/common/EmptyState";
import { mockStudentFeedback } from "@/data/evaluations";
import { useStudent } from "@/hooks/useStudent";
import { formatDateTime } from "@/lib/formatters";
import type { StudentFeedback } from "@/types/evaluation";

const schema = z.object({
  learningExperience: z.number().min(1, "Please select a rating").max(5),
  mentorship: z.number().min(1, "Please select a rating").max(5),
  workEnvironment: z.number().min(1, "Please select a rating").max(5),
  overallExperience: z.number().min(1, "Please select a rating").max(5),
  suggestions: z.string().min(10, "Please provide at least 10 characters"),
  wouldRecommend: z.boolean(),
});
type FeedbackForm = z.infer<typeof schema>;

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          aria-label={`Rate ${star} out of 5`}
          className={`transition-transform hover:scale-105 cursor-pointer ${
            star <= value
              ? "text-amber-500"
              : "text-muted-foreground/30 hover:text-amber-400/60"
          }`}
        >
          <StarIcon className="size-5 fill-current" />
        </button>
      ))}
    </div>
  );
}

const RATING_LABEL = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

export default function FeedbackPage() {
  const { student, activeAllocation } = useStudent();
  const baseReviews = mockStudentFeedback.filter((f) => f.studentId === student?.id);
  const [extraReviews, setExtraReviews] = useState<StudentFeedback[]>([]);
  const existing = [...extraReviews, ...baseReviews];
  const [submitted, setSubmitted] = useState(false);

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    register,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      learningExperience: 0,
      mentorship: 0,
      workEnvironment: 0,
      overallExperience: 0,
      suggestions: "",
      wouldRecommend: true,
    },
  });

  const values = watch();

  const onSubmit = async (data: FeedbackForm) => {
    await new Promise((r) => setTimeout(r, 400));
    if (activeAllocation && student) {
      setExtraReviews((prev) => [
        {
          id: `fb_${Date.now()}`,
          studentId: student.id,
          allocationId: activeAllocation.id,
          internshipId: activeAllocation.internshipId,
          companyId: activeAllocation.companyId,
          internshipTitle: activeAllocation.internshipTitle,
          companyName: activeAllocation.companyName,
          learningExperience: data.learningExperience,
          mentorship: data.mentorship,
          workEnvironment: data.workEnvironment,
          overallExperience: data.overallExperience,
          suggestions: data.suggestions,
          wouldRecommend: data.wouldRecommend,
          submittedAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
    reset();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Feedback">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
          <CheckCircle2Icon className="size-3.5 text-emerald-500" />
          Confidential
        </span>
      </PageHeader>

      {/* Submit Feedback Form */}
      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border/80 bg-card p-10 text-center shadow-sm space-y-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2Icon className="size-6" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Feedback Submitted</h3>
          <p className="max-w-md text-xs text-muted-foreground">
            Thank you for sharing your feedback on your internship experience.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-1 rounded-xl font-medium"
            onClick={() => setSubmitted(false)}
          >
            Submit Another Review
          </Button>
        </div>
      ) : !activeAllocation ? (
        <div className="rounded-2xl border border-border/80 bg-card shadow-sm">
          <EmptyState
            icon={MessageSquareIcon}
            title="No active internship to review"
            description="You can submit feedback once you have an active internship allocation."
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-6">
          <div className="border-b border-border/60 pb-3">
            <h3 className="text-sm font-semibold text-foreground">Submit Feedback</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {activeAllocation.internshipTitle} · {activeAllocation.companyName}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "learningExperience" as const, label: "Learning Experience" },
                { name: "mentorship" as const, label: "Mentorship & Guidance" },
                { name: "workEnvironment" as const, label: "Work Environment" },
                { name: "overallExperience" as const, label: "Overall Experience" },
              ].map((field) => (
                <div
                  key={field.name}
                  className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-2"
                >
                  <Label className="text-xs font-semibold text-foreground">{field.label}</Label>
                  <div className="flex items-center justify-between pt-0.5">
                    <StarRating
                      value={values[field.name]}
                      onChange={(v) => setValue(field.name, v, { shouldValidate: true })}
                    />
                    {values[field.name] > 0 && (
                      <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        {RATING_LABEL[values[field.name]]}
                      </span>
                    )}
                  </div>
                  {errors[field.name] && (
                    <p className="text-[11px] text-rose-600 dark:text-rose-400">
                      {errors[field.name]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="suggestions" className="text-xs font-semibold text-foreground">
                Comments &amp; Suggestions
              </Label>
              <Textarea
                id="suggestions"
                placeholder="Share what went well and any suggestions for improvement..."
                className="min-h-[100px] rounded-xl text-xs sm:text-sm"
                {...register("suggestions")}
              />
              {errors.suggestions && (
                <p className="text-xs text-rose-600 dark:text-rose-400">
                  {errors.suggestions.message}
                </p>
              )}
            </div>

            <label
              htmlFor="recommend"
              className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-muted/20 px-3.5 py-3 text-xs text-foreground cursor-pointer"
            >
              <input
                type="checkbox"
                id="recommend"
                {...register("wouldRecommend")}
                className="size-4 rounded accent-primary cursor-pointer"
              />
              <span>I would recommend this internship to other students.</span>
            </label>

            <div className="flex justify-end">
              <Button
                type="submit"
                size="sm"
                disabled={isSubmitting}
                className="gap-1.5 rounded-xl px-5 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
              >
                <SendIcon className="size-3.5" />
                <span>{isSubmitting ? "Submitting…" : "Submit Feedback"}</span>
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Past Submitted Feedback */}
      {existing.length > 0 && (
        <div className="space-y-3.5">
          <h3 className="text-sm font-semibold text-foreground">
            Previous Reviews ({existing.length})
          </h3>

          {existing.map((fb) => (
            <div
              key={fb.id}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{fb.internshipTitle}</h4>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Building2Icon className="size-3.5 text-primary/80" />
                    <span>{fb.companyName}</span>
                  </p>
                </div>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  Submitted
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Learning Experience", val: fb.learningExperience },
                  { label: "Mentorship", val: fb.mentorship },
                  { label: "Work Environment", val: fb.workEnvironment },
                  { label: "Overall Experience", val: fb.overallExperience },
                ].map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3.5 py-2.5 text-xs"
                  >
                    <span className="text-muted-foreground">{r.label}</span>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <StarIcon
                            key={s}
                            className={`size-3.5 fill-current ${
                              s <= r.val ? "text-amber-500" : "text-muted-foreground/20"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-medium text-foreground">{RATING_LABEL[r.val]}</span>
                    </div>
                  </div>
                ))}
              </div>

              {fb.suggestions && (
                <p className="rounded-xl border border-border/60 bg-muted/20 p-3.5 text-xs text-muted-foreground">
                  {fb.suggestions}
                </p>
              )}

              <p className="text-[11px] text-muted-foreground">
                Submitted {formatDateTime(fb.submittedAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
