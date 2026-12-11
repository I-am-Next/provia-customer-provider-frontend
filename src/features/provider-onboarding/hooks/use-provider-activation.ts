"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { authService } from "@/api/services/auth.service";
import { decodeAccessToken } from "@/lib/auth/jwt";
import { useAuthStore } from "@/store/auth/auth.store";

const POLL_INTERVAL_MS = 4_000;
const MAX_AUTOMATIC_ATTEMPTS = 20;

type ActivationStatus = "waiting" | "checking" | "activated";

export function useProviderActivation() {
  const [status, setStatus] = useState<ActivationStatus>("waiting");
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const checkingRef = useRef(false);
  const attemptsRef = useRef(0);
  const activatedRef = useRef(false);

  const checkActivation = useCallback(async (): Promise<boolean> => {
    if (checkingRef.current || activatedRef.current) {
      return false;
    }

    checkingRef.current = true;
    setStatus("checking");
    setError(null);

    try {
      const initialState = useAuthStore.getState();
      const currentRefreshToken = initialState.refreshToken;

      if (!currentRefreshToken) {
        throw new Error(
          "Your session could not be refreshed. Please sign in again.",
        );
      }

      const response = await authService.refreshToken(currentRefreshToken);

      const latestState = useAuthStore.getState();

      // Do not overwrite a session that changed while the request was running.
      if (latestState.refreshToken !== currentRefreshToken) {
        return false;
      }

      const claims = decodeAccessToken(response.accessToken);

      // Ensure the refreshed token belongs to the currently signed-in user.
      const currentUser = latestState.user;

      if (!currentUser || currentUser.userId !== claims.sub) {
        throw new Error("Your account session changed. Please sign in again.");
      }

      // Persist rotated tokens whether or not provider activation is ready.
      latestState.updateAccessToken(response.accessToken);
      latestState.updateRefreshToken(response.refreshToken);

      if (!claims.roles.includes("PROVIDER")) {
        setStatus("waiting");
        return false;
      }

      useAuthStore.getState().setUser({
        ...currentUser,
        roles: claims.roles,
        activeWorkspace: "PROVIDER",
      });

      activatedRef.current = true;
      setStatus("activated");
      setError(null);

      return true;
    } catch (activationError) {
      setStatus("waiting");

      setError(
        activationError instanceof Error
          ? activationError.message
          : "We couldn't check your activation just now. Please try again.",
      );

      return false;
    } finally {
      checkingRef.current = false;

      attemptsRef.current += 1;
      setAttempts(attemptsRef.current);
    }
  }, []);

  useEffect(() => {
    if (activatedRef.current) {
      return;
    }

    void checkActivation();

    const interval = window.setInterval(() => {
      if (attemptsRef.current >= MAX_AUTOMATIC_ATTEMPTS) {
        window.clearInterval(interval);
        return;
      }

      void checkActivation();
    }, POLL_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, [checkActivation]);

  return {
    isChecking: status === "checking",
    isActivated: status === "activated",
    attempts,
    error,
    checkActivation,
    automaticChecksExhausted: attempts >= MAX_AUTOMATIC_ATTEMPTS,
  };
}
