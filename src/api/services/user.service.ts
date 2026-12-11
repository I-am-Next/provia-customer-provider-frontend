import { apiClient } from "../axios/client";

import type { UserProfile, UserProfileUpdateRequest } from "../types/user";

import type { UserLocationUpdateRequest } from "../types/location";

export const userService = {
  async getMyProfile(): Promise<UserProfile> {
    const response = await apiClient.get<UserProfile>("/users/me");

    return response.data;
  },

  async updateMyProfile(
    request: UserProfileUpdateRequest,
  ): Promise<UserProfile> {
    const response = await apiClient.put<UserProfile>("/users/me", request);

    return response.data;
  },

  async updateMyLocation(
    request: UserLocationUpdateRequest,
  ): Promise<UserProfile> {
    const response = await apiClient.put<UserProfile>(
      "/users/me/location",
      request,
    );

    return response.data;
  },
};
