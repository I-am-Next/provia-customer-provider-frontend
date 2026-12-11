import type { UserProfile } from "@/api/types/user";
import { getDefaultWorkspace, type User } from "@/store/auth/auth.store";
import { decodeAccessToken } from "./jwt";

export function mapProfileToAuthUser(
  profile: UserProfile,
  accessToken: string,
): User {
  const claims = decodeAccessToken(accessToken);

  if (claims.sub !== profile.authUserId) {
    throw new Error("Authenticated user does not match the profile response.");
  }

  return {
    userId: profile.authUserId,
    email: profile.email,

    firstName: profile.firstName,
    lastName: profile.lastName,
    phone: profile.phone,

    profilePhotoUrl: null,
    createdAt: profile.createdAt,

    // Roles come from the authenticated JWT.
    roles: claims.roles,

    // Choose a safe initial workspace.
    activeWorkspace: getDefaultWorkspace(claims.roles),
  };
}
