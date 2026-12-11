import type { PreferredLocation } from "./location";

export interface UserProfile {
  id: number;
  authUserId: string;
  email: string;

  firstName: string | null;
  lastName: string | null;
  phone: string | null;

  createdAt: string;

  country: string | null;
  state: string | null;
  city: string | null;
  area: string | null;

  latitude: number | null;
  longitude: number | null;

  locationUpdatedAt: string | null;
}

export interface UserProfileUpdateRequest {
  firstName: string;
  lastName: string;
  phone: string;
}

export type { PreferredLocation };
