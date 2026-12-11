import type { AppRole } from "@/lib/auth/jwt";
import { getDefaultWorkspace, type Workspace } from "@/store/auth/auth.store";

const ROLE_HOME_PATHS: Record<AppRole, string> = {
  USER: "/home",
  PROVIDER: "/providers/dashboard",
  ADMIN: "/admin",
};

/**
 * Resolves the appropriate home page for an authenticated account.
 *
 * For multi-role accounts, the active workspace takes priority.
 * ADMIN does not override CUSTOMER or PROVIDER navigation.
 */
export function getRoleHomePath(
  roles: AppRole | AppRole[],
  activeWorkspace?: Workspace,
): string {
  const normalizedRoles = Array.isArray(roles) ? roles : [roles];

  // Respect the explicitly selected workspace first.
  if (activeWorkspace === "CUSTOMER" && normalizedRoles.includes("USER")) {
    return ROLE_HOME_PATHS.USER;
  }

  if (activeWorkspace === "PROVIDER" && normalizedRoles.includes("PROVIDER")) {
    return ROLE_HOME_PATHS.PROVIDER;
  }

  // Fall back to the account's default workspace.
  const defaultWorkspace = getDefaultWorkspace(normalizedRoles);

  if (defaultWorkspace === "CUSTOMER" && normalizedRoles.includes("USER")) {
    return ROLE_HOME_PATHS.USER;
  }

  if (defaultWorkspace === "PROVIDER" && normalizedRoles.includes("PROVIDER")) {
    return ROLE_HOME_PATHS.PROVIDER;
  }

  // An administrator-only account can still use the admin
  // route if it is explicitly supported in this application.
  if (normalizedRoles.includes("ADMIN")) {
    return ROLE_HOME_PATHS.ADMIN;
  }

  return "/login";
}
