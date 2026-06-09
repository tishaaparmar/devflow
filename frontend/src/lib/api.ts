import axios from "axios";

export const API_BASE_URL =
  (typeof window !== "undefined" && (window as any).__DEVFLOW_API__) ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8080/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("devflow_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err?.response?.status === 401 && typeof window !== "undefined") {
      // Optional global handler
    }
    return Promise.reject(err);
  },
);
