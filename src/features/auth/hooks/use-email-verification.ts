"use client";

import { useCallback, useState } from "react";
import axios from "axios";

import { authService } from "@/api/services/auth.service";

import type {
  EmailVerificationState,
  VerificationActionResult,
} from "@/api/types/verification.types";

const INITIAL_STATE: EmailVerificationState = {
  status: "idle",
  message: null,
};

function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data as
      | {
          message?: unknown;
          detail?: unknown;
        }
      | undefined;

    if (typeof responseData?.message === "string") {
      return responseData.message;
    }

    if (typeof responseData?.detail === "string") {
      return responseData.detail;
    }
  }

  return error instanceof Error ? error.message : fallback;
}

export function useEmailVerification() {
  const [verification, setVerification] =
    useState<EmailVerificationState>(INITIAL_STATE);

  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [resendError, setResendError] = useState<string | null>(null);

  const verifyEmail = useCallback(
    async (token: string): Promise<VerificationActionResult> => {
      if (!token.trim()) {
        const message = "The verification link does not contain a valid token.";

        setVerification({
          status: "error",
          message,
        });

        return { success: false, message };
      }

      setVerification({
        status: "verifying",
        message: "We're verifying your email address...",
      });

      try {
        const message = await authService.verifyEmail({
          token: token.trim(),
        });

        const successMessage =
          message || "Your email address has been verified successfully.";

        setVerification({
          status: "success",
          message: successMessage,
        });

        return {
          success: true,
          message: successMessage,
        };
      } catch (error) {
        const errorMessage = getApiErrorMessage(
          error,
          "We couldn't verify your email address. Please try again.",
        );

        setVerification({
          status: "error",
          message: errorMessage,
        });

        return {
          success: false,
          message: errorMessage,
        };
      }
    },
    [],
  );

  const resendVerification = useCallback(
    async (email: string): Promise<VerificationActionResult> => {
      setIsResending(true);
      setResendMessage(null);
      setResendError(null);

      try {
        const message = await authService.resendVerification({
          email: email.trim().toLowerCase(),
        });

        const successMessage =
          message ||
          "If the account exists and requires verification, a verification email will be sent shortly.";

        setResendMessage(successMessage);

        return {
          success: true,
          message: successMessage,
        };
      } catch (error) {
        const errorMessage = getApiErrorMessage(
          error,
          "We couldn't request another verification email. Please try again.",
        );

        setResendError(errorMessage);

        return {
          success: false,
          message: errorMessage,
        };
      } finally {
        setIsResending(false);
      }
    },
    [],
  );

  const resetVerification = useCallback(() => {
    setVerification(INITIAL_STATE);
  }, []);

  return {
    verification,
    isResending,
    resendMessage,
    resendError,
    verifyEmail,
    resendVerification,
    resetVerification,
  };
}
