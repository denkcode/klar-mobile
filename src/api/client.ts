import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "@/services/tokenStorage";
import { useAuthStore } from "@/store/auth.store";
import { queryClient } from "@/api/queryClient";

const baseURL = process.env.EXPO_PUBLIC_API_URL;

const apiClient = axios.create({ baseURL, timeout: 20000 });
let refreshInProgress: Promise<{ accessToken: string; refreshToken: string } | null> | null = null;

apiClient.interceptors.request.use(async (config) => {
  const accessToken = await getAccessToken();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as (InternalAxiosRequestConfig & { _retried?: boolean }) | undefined;
    if (error.response?.status !== 401 || !request || request._retried ||
      request.url?.includes("/api/auth/refresh") || request.url?.includes("/api/auth/login") ||
      request.url?.includes("/api/auth/register")) {
      return Promise.reject(error);
    }

    request._retried = true;
    if (!refreshInProgress) {
      refreshInProgress = (async () => {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          await clearTokens();
          useAuthStore.getState().clearIsAuthenticated();
          queryClient.clear();
          return null;
        }
        if (!baseURL) return null;
        try {
          const { data } = await axios.post<{ accessToken: string; refreshToken: string }>(
            `${baseURL}/api/auth/refresh`, { refreshToken }, { timeout: 20000 },
          );
          await saveTokens(data.accessToken, data.refreshToken);
          return { accessToken: data.accessToken, refreshToken: data.refreshToken };
        } catch (refreshError) {
          if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
            await clearTokens();
            useAuthStore.getState().clearIsAuthenticated();
            queryClient.clear();
          }
          return null;
        } finally {
          refreshInProgress = null;
        }
      })();
    }

    const token = await refreshInProgress;
    if (!token) return Promise.reject(error);
    request.headers.Authorization = `Bearer ${token.accessToken}`;
    if (request.url?.includes("/api/auth/logout")) {
      const body = typeof request.data === "string" ? JSON.parse(request.data) : request.data;
      request.data = { ...body, refreshToken: token.refreshToken };
    }
    return apiClient(request);
  },
);

export default apiClient;
