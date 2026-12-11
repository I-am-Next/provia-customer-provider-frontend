import axios from "axios";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { userService } from "@/api/services/user.service";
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

type AuthRouter = {
  replace: (href: string) => void;
  refresh: () => void;
};

export async function completeAuthentication(
  accessToken: string,
  refreshToken: string,
  router: AuthRouter,
  fallbackEmail?: string,
): Promise<void> {
  if (!accessToken || !refreshToken) {
    throw new Error("Authentication did not return valid Provia tokens.");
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
      email: claims.email ?? fallbackEmail ?? "",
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
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        customerProfileStatus = "incomplete";
      } else {
        console.error(
          "Authentication succeeded, but customer profile retrieval failed.",
          error,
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
}
