"use client";

import { useState } from "react";
import type { ElementType } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRightIcon,
  BuildingIcon,
  EyeIcon,
  EyeOffIcon,
  GraduationCapIcon,
  Loader2Icon,
  LockKeyholeIcon,
  MailIcon,
  ShieldIcon,
} from "lucide-react";

import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/lib/constants";
import { ROLE_HOME } from "@/lib/permissions";
import { loginSchema, type LoginFormData } from "@/lib/validations";
import { loginService } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";
import type { UserRole } from "@/types/user";

const ROLES: { value: UserRole; label: string; icon: ElementType }[] = [
  { value: "student", label: "Student", icon: GraduationCapIcon },
  { value: "company", label: "Company", icon: BuildingIcon },
  { value: "admin", label: "Admin", icon: ShieldIcon },
];

export function LoginFormCard() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const mode = useThemeStore((s) => s.mode);

  const [showPw, setShowPw] = useState(false);
  const [serverErr, setServerErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("student");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: "student",
      email: "",
      password: "",
    },
  });

  function handleRoleSelect(r: UserRole) {
    setSelectedRole(r);
    setValue("role", r, { shouldValidate: true, shouldDirty: true });
    setServerErr("");
  }

  async function onSubmit(data: LoginFormData) {
    setLoading(true);
    setServerErr("");
    try {
      const user = await loginService({ ...data, role: selectedRole });
      login(user);
      router.push(ROLE_HOME[user.role]);
    } catch (e) {
      setServerErr(e instanceof Error ? e.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full max-w-[420px]">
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
          Sign in
        </h1>

        <div className="mt-4 grid grid-cols-3 rounded-xl border border-border bg-muted/60 p-1 dark:border-white/[0.08] dark:bg-[#080b13]">
          {ROLES.map((r) => {
            const isSelected = selectedRole === r.value;
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => handleRoleSelect(r.value)}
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
            actionType="login"
            dividerText="or"
            variant={mode === "dark" ? "dark" : "light"}
            onError={(err) => setServerErr(err)}
          />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input type="hidden" value={selectedRole} {...register("role")} />

          <div>
            <Label className="mb-1.5 block text-xs font-medium text-foreground/80 dark:text-slate-300">
              Email
            </Label>
            <div className="relative">
              <MailIcon
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground dark:text-slate-500"
              />
              <Input
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                className="h-10.5 rounded-xl border border-border bg-background pl-10 pr-3.5 text-xs text-foreground placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:border-slate-700/80 dark:bg-[#080b13] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <Label className="text-xs font-medium text-foreground/80 dark:text-slate-300">
                Password
              </Label>
              <Link
                href={ROUTES.forgotPassword}
                className="text-xs font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 hover:underline"
              >
                Forgot?
              </Link>
            </div>

            <div className="relative">
              <LockKeyholeIcon
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground dark:text-slate-500"
              />
              <Input
                type={showPw ? "text" : "password"}
                placeholder="Enter password"
                autoComplete="current-password"
                className="h-10.5 rounded-xl border border-border bg-background pl-10 pr-10 text-xs text-foreground placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/25 dark:border-slate-700/80 dark:bg-[#080b13] dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-slate-500"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground dark:text-slate-500 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverErr && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              {serverErr}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-10.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-110 text-white font-semibold text-xs shadow-[0_8px_24px_rgba(249,115,22,0.3)] transition-all cursor-pointer"
          >
            {loading ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : (
              <>
                <span>Sign in</span>
                <ArrowRightIcon className="size-3.5 ml-1" />
              </>
            )}
          </Button>
        </form>

        <div className="mt-4 text-center text-xs text-muted-foreground dark:text-slate-400">
          No account?{" "}
          <Link
            href={ROUTES.register}
            className="font-semibold text-orange-600 hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 hover:underline"
          >
            Create one
          </Link>
        </div>
      </div>
    </section>
  );
}
