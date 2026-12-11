import axios from "axios";
import { setupInterceptors } from "./interceptors";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_GATEWAY_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_GATEWAY_URL is not configured.");
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

setupInterceptors(apiClient);
