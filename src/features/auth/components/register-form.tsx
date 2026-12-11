"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import ProviaGoogleSignIn from "./provia-google-sign-in";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Check,
  AlertCircle,
} from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { AuthBackButton } from "./auth-back-button";
import { RegistrationSuccess } from "./registration-success";

import { authService } from "@/api/services/auth.service";

import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/register-schema";

export default function RegisterForm() {
  const searchParams = useSearchParams();

  const selectedRole =
    searchParams.get("role") === "PROVIDER" ? "PROVIDER" : "USER";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const password = watch("password");

  const passwordChecks = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter (a-z)",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number (0-9)",
      valid: /[0-9]/.test(password),
    },
  ];

  async function onSubmit(data: RegisterFormValues) {
    setRegisterError(null);

    try {
      const email = data.email.trim().toLowerCase();

      const response = await authService.register({
        fullName: data.fullName.trim(),
        email,
        password: data.password,
      });

      if (!response.verificationRequired) {
        throw new Error(
          "The registration response did not confirm that email verification is required.",
        );
      }

      // Public registration creates a USER account.
      // Provider onboarding happens after email verification and login.
      setRegisteredEmail(response.email || email);
    } catch (error) {
      console.error("Registration failed.", error);

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        const responseData = error.response?.data as
          | {
              message?: unknown;
              detail?: unknown;
            }
          | undefined;

        const serverMessage =
          typeof responseData?.message === "string"
            ? responseData.message
            : typeof responseData?.detail === "string"
              ? responseData.detail
              : null;

        setRegisterError(
          status === 409
            ? "An account with this email already exists. Please sign in."
            : serverMessage ||
                "We couldn't create your account. Please try again.",
        );
      } else {
        setRegisterError(
          error instanceof Error
            ? error.message
            : "We couldn't create your account. Please try again.",
        );
      }
    }
  }

  if (registeredEmail) {
    return (
      <RegistrationSuccess
        email={registeredEmail}
        accountType={selectedRole === "PROVIDER" ? "provider" : "customer"}
      />
    );
  }

  const inputClass =
    "h-[50px] w-full rounded-xl border border-emerald-400/20 bg-[#06271F]/80 pl-11 pr-11 text-sm text-[#F5FFF9] outline-none transition placeholder:text-[#B8C9C0]/60 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30";

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#03140F]">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col px-6 pb-8 pt-7">
        <header className="flex items-center justify-between">
          <AuthBackButton fallback="/" />
          <BrandLogo />
          <div className="w-10" />
        </header>

        <section className="mt-10">
          <div className="mb-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-950/40 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Your Provia account
              </span>
            </div>

            <h1 className="text-[30px] font-bold tracking-tight text-white">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#B8C9C0]">
              Join Provia to discover trusted professionals and manage your
              service bookings.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />
                <input
                  {...register("fullName")}
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  aria-invalid={!!errors.fullName}
                  className={inputClass}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />
                <input
                  {...register("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="Email address"
                  aria-invalid={!!errors.email}
                  className={inputClass}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Password"
                  aria-invalid={!!errors.password}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B8C9C0]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />
                <input
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Confirm password"
                  aria-invalid={!!errors.confirmPassword}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#B8C9C0]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-emerald-400/20 bg-[#06271F]/70 p-3.5">
              <p className="mb-3 text-xs font-medium text-white">
                Your password must contain:
              </p>
              <div className="space-y-2">
                {passwordChecks.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <Check
                      size={15}
                      className={
                        item.valid ? "text-emerald-400" : "text-white/25"
                      }
                    />
                    <span
                      className={`text-xs ${
                        item.valid ? "text-emerald-300" : "text-[#B8C9C0]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  {...register("acceptTerms")}
                  type="checkbox"
                  className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-400"
                />
                <span className="text-xs leading-5 text-[#B8C9C0]">
                  I agree to Provia&apos;s{" "}
                  <Link
                    href="/terms"
                    className="font-semibold text-emerald-400 hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-emerald-400 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.acceptTerms.message}
                </p>
              )}
            </div>

            {registerError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <p>{registerError}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-600 font-bold text-[#03140F] shadow-[0_8px_28px_rgba(0,230,118,0.18)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                "Creating account..."
              ) : (
                <>
                  Create account
                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <ProviaGoogleSignIn mode="register" disabled={isSubmitting} />

          <p className="mt-7 text-center text-sm text-[#91A99C]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-emerald-400 hover:text-emerald-300"
            >
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
