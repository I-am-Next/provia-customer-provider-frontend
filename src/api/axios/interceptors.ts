import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { authService } from "@/api/services/auth.service";
import { useAuthStore } from "@/store/auth/auth.store";

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type QueueItem = {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
};

let isRefreshing = false;
let interceptorsRegistered = false;

let failedQueue: QueueItem[] = [];

function processQueue(error: unknown, token?: string) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
      return;
    }

    if (token) {
      resolve(token);
      return;
    }

    reject(new Error("Token refresh failed."));
  });

  failedQueue = [];
}

function isPublicAuthEndpoint(url?: string) {
  if (!url) return false;

  return /\/auth\/(register|login|google|refresh|logout|verify-email|resend-verification)(?:[/?]|$)/.test(
    url,
  );
}

export function setupInterceptors(client: AxiosInstance) {
  if (interceptorsRegistered) return;

  interceptorsRegistered = true;

  client.interceptors.request.use(
    (config) => {
      if (isPublicAuthEndpoint(config.url)) {
        delete config.headers.Authorization;
        return config;
      }

      const token = useAuthStore.getState().accessToken;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  client.interceptors.response.use(
    (response) => response,

    async (error: AxiosError) => {
      const originalRequest = error.config as
        | RetryableRequestConfig
        | undefined;

      if (!error.response || !originalRequest) {
        return Promise.reject(error);
      }

      if (error.response.status !== 401) {
        return Promise.reject(error);
      }

      if (isPublicAuthEndpoint(originalRequest.url)) {
        return Promise.reject(error);
      }

      const authStore = useAuthStore.getState();

      if (originalRequest._retry) {
        authStore.logout();
        return Promise.reject(error);
      }

      const refreshToken = authStore.refreshToken;

      if (!refreshToken) {
        authStore.logout();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest._retry = true;
          originalRequest.headers.Authorization = `Bearer ${token}`;

          return client(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const tokens = await authService.refreshToken(refreshToken);

        authStore.updateAccessToken(tokens.accessToken);
        authStore.updateRefreshToken(tokens.refreshToken);

        processQueue(null, tokens.accessToken);

        originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`;

        return client(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        authStore.logout();

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    },
  );
}
