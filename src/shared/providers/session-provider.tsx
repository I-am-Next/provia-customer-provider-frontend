"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";

import { userService } from "@/api/services/user.service";
import {
  useAuthStore,
  canAccessWorkspace,
  getDefaultWorkspace,
} from "@/store/auth/auth.store";
import { decodeAccessToken } from "@/lib/auth/jwt";
import { mapProfileToAuthUser } from "@/lib/auth/auth-user";
import { isCustomerProfileComplete } from "@/features/customer-onboarding/lib/customer-profile-completion";

const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export default function SessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const hydrated = useAuthStore((state) => state.hydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (!hydrated || !accessToken || useMocks) {
      return;
    }

    // Capture the validated token so it is non-null inside async functions.
    const token = accessToken;

    let cancelled = false;

    async function restoreSession() {
      try {
        const claims = decodeAccessToken(token);

        if (cancelled) return;

        // Ensure the current token still belongs to this session.
        const initialState = useAuthStore.getState();

        if (initialState.accessToken !== token) {
          return;
        }

        const currentUser = initialState.user;

        const activeWorkspace =
          currentUser?.userId === claims.sub &&
          canAccessWorkspace(claims.roles, currentUser.activeWorkspace)
            ? currentUser.activeWorkspace
            : getDefaultWorkspace(claims.roles);

        const rolesChanged =
          !currentUser ||
          currentUser.userId !== claims.sub ||
          claims.roles.length !== currentUser.roles.length ||
          !claims.roles.every((role) => currentUser.roles.includes(role));

        if (rolesChanged || currentUser?.activeWorkspace !== activeWorkspace) {
          setUser({
            userId: claims.sub,
            email: claims.email ?? currentUser?.email ?? "",
            firstName: currentUser?.firstName ?? null,
            lastName: currentUser?.lastName ?? null,
            phone: currentUser?.phone ?? null,
            profilePhotoUrl: currentUser?.profilePhotoUrl ?? null,
            createdAt: currentUser?.createdAt ?? "",
            roles: claims.roles,
            activeWorkspace,
          });
        }

        // Provider and admin routes must not be redirected into
        // customer onboarding. Provider onboarding is available to USER.
        const isProviderRoute =
          pathname === "/providers" || pathname.startsWith("/providers/");

        const isAdminRoute =
          pathname === "/admin" || pathname.startsWith("/admin/");

        if (isProviderRoute || isAdminRoute) {
          return;
        }

        // Only customer workspace sessions need customer profile checks.
        if (!claims.roles.includes("USER") || activeWorkspace !== "CUSTOMER") {
          return;
        }

        const isCustomerOnboardingRoute = pathname === "/onboarding/customer";

        try {
          const profile = await userService.getMyProfile();

          if (cancelled) return;

          // Do not update a session that has changed while the request
          // was in progress.
          if (useAuthStore.getState().accessToken !== token) {
            return;
          }

          const mappedUser = mapProfileToAuthUser(profile, token);
          const latestUser = useAuthStore.getState().user;

          const latestWorkspace =
            latestUser?.userId === claims.sub &&
            canAccessWorkspace(claims.roles, latestUser.activeWorkspace)
              ? latestUser.activeWorkspace
              : activeWorkspace;

          setUser({
            ...mappedUser,
            activeWorkspace: latestWorkspace,
          });

          const profileComplete = isCustomerProfileComplete(profile);

          if (!profileComplete && !isCustomerOnboardingRoute) {
            router.replace("/onboarding/customer");
            return;
          }

          if (profileComplete && isCustomerOnboardingRoute) {
            router.replace("/home");
          }
        } catch (profileError) {
          if (cancelled) return;

          if (useAuthStore.getState().accessToken !== token) {
            return;
          }

          if (
            axios.isAxiosError(profileError) &&
            profileError.response?.status === 404
          ) {
            // The User Service may still be processing the registration
            // event. Preserve the session and direct the customer to
            // onboarding, where profile provisioning can be retried.
            if (!isCustomerOnboardingRoute) {
              router.replace("/onboarding/customer");
            }
            return;
          }

          // A temporary network or server failure must not log out
          // an otherwise authenticated user.
          console.error(
            "Customer profile could not be retrieved during session restoration.",
            profileError,
          );
        }
      } catch (error) {
        if (cancelled) return;

        if (useAuthStore.getState().accessToken !== token) {
          return;
        }

        // An invalid token cannot restore an authenticated session.
        console.error("Session restoration failed.", error);
        logout();
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, [hydrated, accessToken, pathname, router, setUser, logout]);

  return <>{children}</>;
}
