// ── Auth API service ──
import { api } from "../api";
import type { LoginRequest, RegisterRequest, AuthResponse } from "../types";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const authService = {
  login: (data: LoginRequest) =>
    api.post<ApiResponse<AuthResponse>>("/auth/login", data).then((r) => r.data.data),

  register: (data: RegisterRequest) =>
    api.post<ApiResponse<AuthResponse>>("/auth/register", data).then((r) => r.data.data),
};
