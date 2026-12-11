import { api } from "./client";

export interface CreateProviderRequest {
  businessName: string;
  category: string;
  phone: string;
  description: string;
}

export async function createProvider(data: CreateProviderRequest) {
  const response = await api.post("/providers", data);

  return response.data;
}
