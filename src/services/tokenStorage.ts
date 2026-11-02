import * as SecureStore from "expo-secure-store";

export async function saveTokens(
  accessToken: string,
  refreshToken: string,
): Promise<void> {
  await SecureStore.setItemAsync("accessToken", accessToken);
  await SecureStore.setItemAsync("refreshToken", refreshToken);
}

export async function getAccessToken(): Promise<string | null> {
  const token = await SecureStore.getItemAsync("accessToken");
  return token;
}

export async function getRefreshToken(): Promise<string | null> {
  const token = await SecureStore.getItemAsync("refreshToken");
  return token;
}

export async function clearTokens(): Promise<void> {
  await SecureStore.deleteItemAsync("accessToken");
  await SecureStore.deleteItemAsync("refreshToken");
}
