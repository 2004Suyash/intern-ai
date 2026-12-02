"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  Loader2Icon,
  LockKeyholeIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
} from "lucide-react";

import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/constants";
import { ROLE_HOME } from "@/lib/permissions";
import { registerSchema, type RegisterFormData } from "@/lib/validations";
import { registerService } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";
import type { UserRole } from "@/types/user";

const REGISTER_ROLES: { value: UserRole; label: string; icon: typeof GraduationCapIcon }[] = [
  { value: "student", label: "Student", icon: GraduationCapIcon },
  { value: "company", label: "Company", icon: BuildingIcon },
  { value: "admin", label: "Admin", icon: ShieldCheckIcon },
];

export function RegisterWorkspace() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const mode = useThemeStore((s) => s.mode);

  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "student",
      agreeTerms: true,
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const passwordVal = watch("password") || "";
  const hasMinLength = passwordVal.length >= 8;
  const hasUppercase = /[A-Z]/.test(passwordVal);
  const hasNumber = /[0-9]/.test(passwordVal);

  function handleRoleChange(r: UserRole) {
    setSelectedRole(r);
    setValue("role", r, { shouldValidate: true, shouldDirty: true });
    setServerError("");
  }

  async function onSubmit(data: RegisterFormData) {
    setIsLoading(true);
    setServerError("");
    try {
      const user = await registerService({ ...data, role: selectedRole });
      login(user);
      router.push(ROLE_HOME[user.role]);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const nameLabel =
    selectedRole === "company"
      ? "Company name"
      : selectedRole === "admin"
      ? "Admin name"
      : "Full name";

  const namePlaceholder =
    selectedRole === "company"
      ? "Enter company name"
      : selectedRole === "admin"
      ? "Enter admin name"
      : "Enter your full name";

  return (
    <section className="w-full max-w-[440px]">
      <div className="rounded-2xl border border-border bg-card p-7 sm:p-8 shadow-xl dark:border-white/[0.10] dark:bg-gradient-to-b dark:from-[#111625]/95 dark:to-[#0b0e18]/95 dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <div className="mb-5 flex items-center gap-2.5 lg:hidden">
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs">
            <GraduationCapIcon size={18} />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground dark:text-white">
            Intern<span className="text-orange-500 dark:text-orange-400">AI</span>
          </span>
        </div>

        <h1 className="text-xl font-bold tracking-tight text-foreground dark:text-white">
          Create account
        </h1>

        <div className="mt-4 grid grid-cols-3 rounded-xl border border-border bg-muted/60 p-1 dark:border-white/[0.08] dark:bg-[#080b13]">
          {REGISTER_ROLES.map((r) => {
            const isSelected = selectedRole === r.value;
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => handleRoleChange(r.value)}
                className={`h-9 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_2px_12px_rgba(249,115,22,0.35)]"
                    : "text-muted-foreground hover:text-foreground dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <r.icon size={14} />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <GoogleAuthButton
            role={selectedRole}
            actionType="register"
            dividerText="or"
            variant={mode === "dark" ? "dark" : "light"}
            onError={(err) => setServerError(err)}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input type="hidden" value={selectedRole} {...register("role")} />

          <div>
            <Label htmlFor="name" className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
              {nameLabel}
            </Label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground dark:text-slate-500" />
              <Input
                id="name"
                placeholder={namePlaceholder}
                className="pl-10 pr-3.5 h-10.5 bg-background border border-border text-foreground text-xs placeholder:text-muted-foreground rounded-xl hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:bg-[#080b13] dark:border-slate-700/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                {...register("name")}
                aria-invalid={!!errors.name}
              />
            </div>
            {errors.name && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="reg-email" className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
                Email
              </Label>
              <div className="relative">
                <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground dark:text-slate-500" />
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="pl-10 pr-3.5 h-10.5 bg-background border border-border text-foreground text-xs placeholder:text-muted-foreground rounded-xl hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:bg-[#080b13] dark:border-slate-700/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email.message}</p>}
            </div>

            <div>
              <Label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
                Phone
              </Label>
              <div className="relative">
                <PhoneIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground dark:text-slate-500" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter mobile number"
                  maxLength={10}
                  className="pl-10 pr-3.5 h-10.5 bg-background border border-border text-foreground text-xs placeholder:text-muted-foreground rounded-xl hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:bg-[#080b13] dark:border-slate-700/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                  {...register("phone")}
                  aria-invalid={!!errors.phone}
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label htmlFor="reg-password" className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
                Password
              </Label>
              <div className="relative">
                <LockKeyholeIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground dark:text-slate-500" />
                <Input
                  id="reg-password"
                  type={showPw ? "text" : "password"}
                  placeholder="Enter password"
                  className="pl-10 pr-10 h-10.5 bg-background border border-border text-foreground text-xs placeholder:text-muted-foreground rounded-xl hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:bg-[#080b13] dark:border-slate-700/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                  {...register("password")}
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground dark:text-slate-500 dark:hover:text-slate-200 cursor-pointer"
                  aria-label={showPw ? "Hide" : "Show"}
                >
                  {showPw ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.password.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
                Confirm
              </Label>
              <div className="relative">
                <LockKeyholeIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground dark:text-slate-500" />
                <Input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm password"
                  className="pl-10 pr-10 h-10.5 bg-background border border-border text-foreground text-xs placeholder:text-muted-foreground rounded-xl hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:bg-[#080b13] dark:border-slate-700/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                  {...register("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground dark:text-slate-500 dark:hover:text-slate-200 cursor-pointer"
                  aria-label={showConfirm ? "Hide" : "Show"}
                >
                  {showConfirm ? (
                    <EyeOffIcon className="size-4" />
                  ) : (
                    <EyeIcon className="size-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground dark:text-slate-500">
            <span className={`inline-flex items-center gap-1 ${hasMinLength ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
              <CheckCircle2Icon className="size-3" /> 8+ chars
            </span>
            <span className={`inline-flex items-center gap-1 ${hasUppercase ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
              <CheckCircle2Icon className="size-3" /> Uppercase
            </span>
            <span className={`inline-flex items-center gap-1 ${hasNumber ? "text-emerald-600 dark:text-emerald-400" : ""}`}>
              <CheckCircle2Icon className="size-3" /> Number
            </span>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <Checkbox
              id="terms"
              defaultChecked
              onCheckedChange={(checked) => setValue("agreeTerms", checked === true)}
              className="bg-background border-border dark:bg-[#080b13] dark:border-slate-700 data-[state=checked]:bg-orange-500 dark:data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
            />
            <Label htmlFor="terms" className="text-xs text-muted-foreground dark:text-slate-400 cursor-pointer">
              I agree to Terms &amp; Privacy
            </Label>
          </div>
          {errors.agreeTerms && (
            <p className="text-xs text-rose-600 dark:text-rose-400">{errors.agreeTerms.message}</p>
          )}

          {serverError && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {serverError}
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-10.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-110 font-semibold text-white text-xs shadow-[0_8px_24px_rgba(249,115,22,0.3)] transition-all cursor-pointer"
          >
            {isLoading ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : (
              <span className="flex items-center gap-1.5">
                <span>Create account</span>
                <ArrowRightIcon className="size-3.5" />
              </span>
            )}
          </Button>
        </form>

        <div className="mt-4 text-center text-xs text-muted-foreground dark:text-slate-400">
          Have an account?{" "}
          <Link href={ROUTES.login} className="font-semibold text-orange-600 hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
