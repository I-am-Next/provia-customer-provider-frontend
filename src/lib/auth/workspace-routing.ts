import type { Workspace } from "@/shared/constants/workspaces";

/**
 * Determines which workspace navigation should be displayed.
 *
 * Direct provider routes take precedence over the stored
 * workspace preference so provider deep links work correctly.
 */
export function isProviderWorkspace(
  pathname: string,
  activeWorkspace: Workspace | null | undefined,
): boolean {
  const isProviderRoute =
    pathname === "/providers" || pathname.startsWith("/providers/");

  if (isProviderRoute) {
    return true;
  }

  if (pathname === "/notifications") {
    return activeWorkspace === "PROVIDER";
  }

  return false;
}
