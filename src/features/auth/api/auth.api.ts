import { authService } from "@/api/services/auth.service";

import type {
  LoginRequest,
  RegisterRequest,
  ResendVerificationRequest,
  VerifyEmailRequest,
} from "@/api/types/auth.types";

export const authApi = {
  register: (data: RegisterRequest) => authService.register(data),

  login: (data: LoginRequest) => authService.login(data),

  verifyEmail: (data: VerifyEmailRequest) => authService.verifyEmail(data),

  resendVerification: (data: ResendVerificationRequest) =>
    authService.resendVerification(data),
};
