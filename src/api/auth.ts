import {
  AuthResponse,
  LoginCredentials,
  RefreshRequest,
  RefreshResponse,
  Register,
} from "@/types/user";
import apiClient from "./client";
export const createUser = async (register: Register): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(
    "/api/auth/register",
    register,
  );
  return response.data;
};

export const loginUser = async (
  credentials: LoginCredentials,
): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(
    "/api/auth/login",
    credentials,
  );
  return response.data;
};

export const refreshSession = async (
  credentials: RefreshRequest,
): Promise<RefreshResponse> => {
  const response = await apiClient.post<RefreshResponse>(
    "/api/auth/refresh",
    credentials,
  );
  return response.data;
};

export const getCurrentUser = async (): Promise<AuthResponse["user"]> => {
  const response = await apiClient.get<AuthResponse["user"]>("/api/auth/me");
  return response.data;
};

export const logoutUser = async (refreshToken: string): Promise<void> => {
  await apiClient.post("/api/auth/logout", { refreshToken });
};
