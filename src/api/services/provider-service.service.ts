import { apiClient } from "@/api/axios/client";
import { mockProviderServices } from "@/mocks/provider-services";
import type { ProviderService } from "@/api/types/provider-service";

const useMocks =
  process.env.NODE_ENV !== "production" &&
  process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export const providerServiceService = {
  async getMyServices(): Promise<ProviderService[]> {
    if (useMocks) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return mockProviderServices as ProviderService[];
    }

    const response = await apiClient.get<ProviderService[]>(
      "/providers/me/services",
    );

    return response.data;
  },

  async getProviderServices(
    providerProfileId: string,
  ): Promise<ProviderService[]> {
    const response = await apiClient.get<ProviderService[]>(
      `/providers/${providerProfileId}/services`,
    );

    return response.data;
  },

  async createService(data: { serviceItemId: string; price: number }) {
    if (useMocks) {
      console.info("Mock service creation is enabled in development.");
      return { success: true };
    }

    const response = await apiClient.post("/providers/services", data);
    return response.data;
  },

  async updateService(id: string, data: { price: number }) {
    if (useMocks) {
      console.info("Mock service update is enabled in development.");
      return { success: true };
    }

    const response = await apiClient.put(`/providers/me/services/${id}`, data);
    return response.data;
  },

  async toggleService(id: string) {
    if (useMocks) {
      console.info("Mock service toggle is enabled in development.");
      return { success: true };
    }

    const response = await apiClient.patch(
      `/providers/me/services/${id}/toggle`,
    );

    return response.data;
  },

  async deleteService(id: string) {
    if (useMocks) {
      console.info("Mock service deletion is enabled in development.");
      return;
    }

    await apiClient.delete(`/providers/me/services/${id}`);
  },
};
