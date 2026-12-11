"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import ProviaGoogleSignIn from "./provia-google-sign-in";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { authService } from "@/api/services/auth.service";
import { userService } from "@/api/services/user.service";

import { loginSchema, type LoginFormValues } from "../schemas/login-schema";

import {
  useAuthStore,
  canAccessWorkspace,
  getDefaultWorkspace,
} from "@/store/auth/auth.store";

import { decodeAccessToken } from "@/lib/auth/jwt";
import { mapProfileToAuthUser } from "@/lib/auth/auth-user";
import {
  getAuthenticationDestination,
  getCustomerProfileStatus,
  type CustomerProfileStatus,
} from "@/lib/auth/onboarding-routing";

export default function LoginForm() {
  const router = useRouter();

  const [loginError, setLoginError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: LoginFormValues) {
    setLoginError(null);

    try {
      const response = await authService.login({
        email: data.email.trim().toLowerCase(),
        password: data.password,
      });

      const { accessToken, refreshToken } = response;

      if (!accessToken || !refreshToken) {
        throw new Error(
          "Authentication succeeded without returning valid tokens.",
        );
      }

      const claims = decodeAccessToken(accessToken);
      const previousUser = useAuthStore.getState().user;

      const activeWorkspace =
        previousUser?.userId === claims.sub &&
        canAccessWorkspace(claims.roles, previousUser.activeWorkspace)
          ? previousUser.activeWorkspace
          : getDefaultWorkspace(claims.roles);

      useAuthStore.getState().setAuth({
        accessToken,
        refreshToken,
        user: {
          userId: claims.sub,
          email: claims.email ?? data.email.trim().toLowerCase(),
          firstName: null,
          lastName: null,
          phone: null,
          profilePhotoUrl: null,
          createdAt: "",
          roles: claims.roles,
          activeWorkspace,
        },
      });

      let customerProfileStatus: CustomerProfileStatus = "unavailable";

      // Retrieve customer profile only when CUSTOMER is the active workspace
      // and the authenticated account has the USER role.
      if (activeWorkspace === "CUSTOMER" && claims.roles.includes("USER")) {
        try {
          const profile = await userService.getMyProfile();

          const authenticatedUser = mapProfileToAuthUser(profile, accessToken);

          const currentState = useAuthStore.getState();

          // Do not overwrite a newer authenticated session.
          if (currentState.accessToken !== accessToken) {
            return;
          }

          const latestWorkspace =
            currentState.user?.userId === claims.sub &&
            canAccessWorkspace(claims.roles, currentState.user.activeWorkspace)
              ? currentState.user.activeWorkspace
              : activeWorkspace;

          currentState.setUser({
            ...authenticatedUser,
            activeWorkspace: latestWorkspace,
          });

          customerProfileStatus = getCustomerProfileStatus(profile);
        } catch (profileError) {
          if (
            axios.isAxiosError(profileError) &&
            profileError.response?.status === 404
          ) {
            // A missing profile is not an invalid login.
            customerProfileStatus = "incomplete";
          } else {
            // A temporary profile-service failure must not invalidate
            // an otherwise successful authentication.
            console.error(
              "Login succeeded, but customer profile retrieval failed.",
              profileError,
            );
          }
        }
      }

      const destination = getAuthenticationDestination({
        roles: claims.roles,
        activeWorkspace,
        customerProfileStatus,
      });

      router.replace(destination);
      router.refresh();
    } catch (error) {
      console.error("Authentication failed.", error);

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

        if (status === 401) {
          setLoginError("Invalid email or password.");
        } else {
          setLoginError(
            serverMessage ?? "We couldn't sign you in. Please try again.",
          );
        }
      } else {
        setLoginError(
          error instanceof Error
            ? error.message
            : "We couldn't sign you in. Please try again.",
        );
      }
    }
  }

  const inputClassName =
    "h-[54px] w-full rounded-xl border border-emerald-400/15 bg-[#071C16] pl-12 pr-12 text-[14px] text-white outline-none transition placeholder:text-[#71877B] hover:border-emerald-400/30 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Email */}
      <div>
        <label
          htmlFor="login-email"
          className="mb-2.5 block text-sm font-medium text-[#E2EEE7]"
        >
          Email address
        </label>

        <div className="relative">
          <Mail
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
          />

          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className={inputClassName}
            {...register("email")}
          />
        </div>

        {errors.email && (
          <p id="login-email-error" className="mt-2 text-xs text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="login-password"
          className="mb-2.5 block text-sm font-medium text-[#E2EEE7]"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/80"
          />

          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            className={inputClassName}
            {...register("password")}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#82998C] transition hover:text-emerald-400"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p id="login-password-error" className="mt-2 text-xs text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="-mt-3 flex justify-end">
        <Link
          href="/forgot-password"
          className="text-xs font-semibold text-emerald-400 transition hover:text-emerald-300"
        >
          Forgot password?
        </Link>
      </div>

      {/* Authentication error */}
      {loginError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm text-red-300"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{loginError}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#00C96B] to-[#00A85A] px-5 text-sm font-semibold text-[#03140F] shadow-[0_8px_28px_rgba(0,230,118,0.15)] transition duration-200 hover:brightness-110 hover:shadow-[0_10px_35px_rgba(0,230,118,0.23)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#03140F]/30 border-t-[#03140F]" />
            Signing you in...
          </>
        ) : (
          <>
            Sign in to Provia
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <ProviaGoogleSignIn mode="login" disabled={isSubmitting} />

      {/* Registration link */}
      <p className="text-center text-sm text-[#91A99C]">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-emerald-400 transition hover:text-emerald-300"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
