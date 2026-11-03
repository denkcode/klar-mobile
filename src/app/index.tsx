import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { restoreSession } from "@/services/session";
import { colors } from "@/theme/colors";
import { useAuthStore } from "@/store/auth.store";

export default function Index() {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;
    let active = true;
    restoreSession()
      .then((authenticated) => {
        if (active) router.replace(authenticated ? "/(app)/(tabs)" : "/(auth)/onboarding");
      })
      .catch(() => active && setError(true));
    return () => { active = false; };
  }, [hasHydrated, router]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.background.primary, gap: 12 }}>
      <ActivityIndicator color={colors.brand.secondary} />
      <Text style={{ color: colors.text.secondary }}>{error ? "Could not restore your session. Restart the app to try again." : "Loading KLAR…"}</Text>
    </View>
  );
}
