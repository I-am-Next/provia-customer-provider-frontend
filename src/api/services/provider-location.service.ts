import axios from "axios";

import { apiClient } from "@/api/axios/client";
import type { ProviderOperatingLocation } from "@/api/types/provider-location";

export const providerLocationService = {
  async getPublicOperatingLocation(
    providerProfileId: string,
  ): Promise<ProviderOperatingLocation | null> {
    try {
      const response = await apiClient.get<ProviderOperatingLocation>(
        `/providers/profile/operating-location/${providerProfileId}`,
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }

      throw error;
    }
  },
};
