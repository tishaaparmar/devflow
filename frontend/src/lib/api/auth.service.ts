import { api } from "../api";
import type { LoginRequest, RegisterRequest, AuthResponse, MeResponse } from "../types";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

function unwrap<T>(response: { data: ApiResponse<T> }): T {
  return response.data.data;
}

export const authService = {
  login: (data: LoginRequest): Promise<AuthResponse> =>
    api.post<ApiResponse<AuthResponse>>("/auth/login", data).then(unwrap),

  register: (data: RegisterRequest): Promise<AuthResponse> =>
    api.post<ApiResponse<AuthResponse>>("/auth/register", data).then(unwrap),

  me: (): Promise<MeResponse> =>
    api.get<ApiResponse<MeResponse>>("/auth/me").then(unwrap),
};
