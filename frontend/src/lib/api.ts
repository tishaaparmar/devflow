import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

declare global {
  interface Window {
    __DEVFLOW_API__?: string;
  }
}

export const API_BASE_URL =
  (typeof window !== "undefined" && window.__DEVFLOW_API__) ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8081/api";

const TOKEN_KEY = "devflow_token";
const AUTH_PATH_PREFIX = "/auth/";

export function isValidJwtFormat(token: string | null | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  return parts.length === 3 && parts.every((part) => part.length > 0);
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(TOKEN_KEY);
  return isValidJwtFormat(token) ? token : null;
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
}

export function purgeInvalidStoredToken(): void {
  if (typeof window === "undefined") return;
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && !isValidJwtFormat(token)) {
    localStorage.removeItem(TOKEN_KEY);
  }
}

function isAuthEndpoint(url: string | undefined): boolean {
  return Boolean(url && url.includes(AUTH_PATH_PREFIX));
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window === "undefined") return config;

  const url = config.url ?? "";
  if (isAuthEndpoint(url) && (url.endsWith("/login") || url.endsWith("/register"))) {
    return config;
  }

  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let isHandlingUnauthorized = false;

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url ?? "";

    if (
      status === 401 &&
      typeof window !== "undefined" &&
      !isAuthEndpoint(requestUrl) &&
      !isHandlingUnauthorized
    ) {
      isHandlingUnauthorized = true;
      clearStoredToken();
      localStorage.removeItem("devflow-auth");

      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }

      isHandlingUnauthorized = false;
    }

    return Promise.reject(error);
  },
);

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export function unwrap<T>(response: { data: ApiResponse<T> }): T {
  return response.data.data;
}

