import { mockJobs } from "@/mocks/jobs";
import { apiClient } from "@/api/axios/client";

export const jobService = {
  async getProviderJobs() {
    if (
      process.env.NEXT_PUBLIC_USE_MOCKS ===
      "true"
    ) {
      return mockJobs;
    }

    const response = await apiClient.get(
      "/providers/me/jobs"
    );

    return response.data;
  },
};