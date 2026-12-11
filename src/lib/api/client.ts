import axios from "axios";

import { getToken } from "../auth/token";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api",

  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Automatically attach JWT token
 */
api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
