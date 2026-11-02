import { AuthResponse, Register } from "@/types/user";
import apiClient from "./client";
import { LoginCredentials } from "@/types/user";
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
