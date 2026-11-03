import axios from "axios";
import { getCurrentUser, refreshSession } from "@/api/auth";
import {
  clearTokens,
  getRefreshToken,
  saveTokens,
} from "@/services/tokenStorage";
import { useAuthStore } from "@/store/auth.store";
export async function restoreSession(): Promise<boolean> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) {
    useAuthStore.getState().clearIsAuthenticated();
    return false;
  }

  try {
    const rotated = await refreshSession({ refreshToken });
    await saveTokens(rotated.accessToken, rotated.refreshToken);
    const user = await getCurrentUser();
    useAuthStore.getState().setUser(user);
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      await clearTokens();
      useAuthStore.getState().clearIsAuthenticated();
      return false;
    }
    return useAuthStore.getState().isAuthenticated;
  }
}
