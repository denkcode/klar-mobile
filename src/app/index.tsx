import { restoreSession } from "@/services/session";
import { useAuthStore } from "@/store/auth.store";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const hasCheckedSession = useAuthStore((state) => state.hasCheckedSession);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasDone = useAuthStore((state) => state.hasDone);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!hasHydrated || hasCheckedSession === false) return;
    if (isAuthenticated) {
      router.replace("/(app)/(tabs)");
    } else {
      router.replace("/(auth)/onboarding");
    }
  }, [hasHydrated, hasCheckedSession, isAuthenticated, router]);

  useEffect(() => {
    let active = true;
    if (!hasHydrated || hasCheckedSession) {
      return;
    }
    restoreSession()
      .then(() => {
        if (!active) return;

        hasDone();
      })
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
  }, [hasHydrated, hasDone, hasCheckedSession]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background.primary,
        gap: 12,
      }}
    >
      <ActivityIndicator color={colors.brand.secondary} />
      <Text style={{ color: colors.text.secondary }}>
        {error
          ? "Could not restore your session. Restart the app to try again."
          : "Loading KLAR…"}
      </Text>
    </View>
  );
}
