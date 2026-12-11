import { apiClient } from "@/api/axios/client";

import type {
  ApiResponse,
  AuthResponse,
  CompletePasswordResetRequest,
  GoogleLoginRequest,
  LoginRequest,
  PasswordResetRequest,
  RefreshTokenRequest,
  RegisterRequest,
  RegisterResponse,
  ResendVerificationRequest,
  VerifyEmailRequest,
} from "@/api/types/auth.types";

export const authService = {
  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<ApiResponse<RegisterResponse>>(
      "/auth/register",
      data,
    );

    return response.data.data;
  },

  async verifyEmail(data: VerifyEmailRequest): Promise<string> {
    const response = await apiClient.post<ApiResponse<string>>(
      "/auth/verify-email",
      data,
    );

    return response.data.data;
  },

  async resendVerification(data: ResendVerificationRequest): Promise<string> {
    const response = await apiClient.post<ApiResponse<string>>(
      "/auth/resend-verification",
      data,
    );

    return response.data.data;
  },

  async requestPasswordReset(email: string): Promise<string> {
    const request: PasswordResetRequest = { email };

    const response = await apiClient.post<ApiResponse<string>>(
      "/auth/password-reset/request",
      request,
    );

    return response.data.data;
  },

  async completePasswordReset(
    token: string,
    newPassword: string,
  ): Promise<string> {
    const request: CompletePasswordResetRequest = {
      token,
      newPassword,
    };

    const response = await apiClient.post<ApiResponse<string>>(
      "/auth/password-reset/complete",
      request,
    );

    return response.data.data;
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      "/auth/login",
      data,
    );

    return response.data.data;
  },

  async googleLogin(idToken: string): Promise<AuthResponse> {
    const request: GoogleLoginRequest = { idToken };

    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      "/auth/google",
      request,
    );

    return response.data.data;
  },

  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const request: RefreshTokenRequest = { refreshToken };

    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      "/auth/refresh",
      request,
    );

    return response.data.data;
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post<ApiResponse<string>>("/auth/logout", {
      refreshToken,
    });
  },
};
