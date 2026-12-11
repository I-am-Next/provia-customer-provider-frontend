import { api } from "./client";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export async function login(data: LoginRequest) {
  const response = await api.post<AuthResponse>("/auth/login", data);

  return response.data;
}
