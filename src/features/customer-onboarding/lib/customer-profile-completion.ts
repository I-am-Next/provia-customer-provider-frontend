import type { UserProfile } from "@/api/types/user";

function hasValue(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function isCustomerProfileComplete(
  profile: UserProfile | null | undefined,
): boolean {
  if (!profile) {
    return false;
  }

  return (
    hasValue(profile.firstName) &&
    hasValue(profile.lastName) &&
    hasValue(profile.phone) &&
    hasValue(profile.country) &&
    hasValue(profile.state) &&
    hasValue(profile.city) &&
    hasValue(profile.area)
  );
}
