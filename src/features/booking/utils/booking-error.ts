import axios from "axios";

type ApiErrorBody = {
  message?: string;
  error?: string;
  detail?: string;
};

export function getBookingErrorMessage(
  error: unknown,
  fallback = "We couldn't submit your booking. Please try again.",
): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const body = error.response?.data;

    return (
      body?.message ?? body?.detail ?? body?.error ?? error.message ?? fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
