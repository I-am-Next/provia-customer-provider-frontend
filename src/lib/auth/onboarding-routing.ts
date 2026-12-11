import type { AppRole } from "@/lib/auth/jwt";
import type { Workspace } from "@/shared/constants/workspaces";
import type { UserProfile } from "@/api/types/user";

import { isCustomerProfileComplete } from "@/features/customer-onboarding/lib/customer-profile-completion";
import { getRoleHomePath } from "@/lib/auth/role-routing";

export type CustomerProfileStatus = "complete" | "incomplete" | "unavailable";

interface AuthenticationDestinationOptions {
  roles: AppRole[];
  activeWorkspace: Workspace;
  customerProfileStatus?: CustomerProfileStatus;
}

/**
 * Resolves the first page shown after successful authentication.
 *
 * Workspace selection determines the destination for accounts
 * with multiple capabilities.
 *
 * ADMIN is an administrative permission/capability. It must not
 * override an account's CUSTOMER or PROVIDER workspace in this app.
 *
 * The separate Provia Admin Dashboard handles administrator access.
 */
export function getAuthenticationDestination({
  roles,
  activeWorkspace,
  customerProfileStatus = "unavailable",
}: AuthenticationDestinationOptions): string {
  if (activeWorkspace === "PROVIDER" && roles.includes("PROVIDER")) {
    return "/providers/dashboard";
  }

  if (activeWorkspace === "CUSTOMER" && roles.includes("USER")) {
    if (customerProfileStatus === "incomplete") {
      return "/onboarding/customer";
    }

    if (customerProfileStatus === "complete") {
      return "/home";
    }

    // A temporary profile-service failure must not invalidate
    // authentication or remove the user's session.
    return "/home";
  }

  return getRoleHomePath(roles, activeWorkspace);
}

/**
 * Determines whether the customer profile is complete.
 */
export function getCustomerProfileStatus(
  profile: UserProfile,
): CustomerProfileStatus {
  return isCustomerProfileComplete(profile) ? "complete" : "incomplete";
}
