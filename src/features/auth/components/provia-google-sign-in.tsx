"use client";

import { useRouter } from "next/navigation";
import axios from "axios";
import { authService } from "@/api/services/auth.service";
import { completeAuthentication } from "@/lib/auth/complete-authentication";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";

type ProviaGoogleSignInProps = {
  mode: "login" | "register";
  disabled?: boolean;
};

export default function ProviaGoogleSignIn({
  mode,
  disabled = false,
}: ProviaGoogleSignInProps) {
  const router = useRouter();

  async function handleGoogleCredential(idToken: string) {
    try {
      const response = await authService.googleLogin(idToken);

      await completeAuthentication(
        response.accessToken,
        response.refreshToken,
        router,
      );
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        const data = error.response?.data as
          | { message?: unknown; detail?: unknown }
          | undefined;

        if (status === 409) {
          throw new Error(
            "An account with this email already exists. Sign in with your password instead.",
          );
        }

        if (status === 401) {
          throw new Error(
            "Google authentication could not be verified. Please try again.",
          );
        }

        throw new Error(
          typeof data?.message === "string"
            ? data.message
            : typeof data?.detail === "string"
              ? data.detail
              : "Google sign-in failed. Please try again.",
        );
      }

      throw error;
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium tracking-wide text-[#91A99C]">
          OR CONTINUE WITH
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <GoogleSignInButton
        onCredential={handleGoogleCredential}
        text={mode === "register" ? "signup_with" : "signin_with"}
        disabled={disabled}
      />
    </div>
  );
}
