import "@/global.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { colors } from "@/theme/colors";
import { useAuthStore } from "@/store/auth.store";
import { queryClient } from "@/api/queryClient";

export default function RootLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background.primary } }}>
        <Stack.Screen name="index" />
        <Stack.Protected guard={!isAuthenticated}><Stack.Screen name="(auth)" /></Stack.Protected>
        <Stack.Protected guard={isAuthenticated}><Stack.Screen name="(app)" /></Stack.Protected>
      </Stack>
    </QueryClientProvider>
  );
}
