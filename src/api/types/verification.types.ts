export interface EmailVerificationState {
  status: "idle" | "verifying" | "success" | "error";
  message: string | null;
}

export interface VerifyEmailPayload {
  token: string;
}

export interface ResendVerificationPayload {
  email: string;
}

export type VerificationActionResult = {
  success: boolean;
  message: string;
};
