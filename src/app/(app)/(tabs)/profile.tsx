import { useState } from "react";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { logoutUser } from "@/api/auth";
import { Button } from "@/components/ui/Button";
import { Card, Muted, Page, PageTitle } from "@/components/app/Screen";
import { clearTokens, getRefreshToken } from "@/services/tokenStorage";
import { useAuthStore } from "@/store/auth.store";
import { colors } from "@/theme/colors";
import { queryClient } from "@/api/queryClient";

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearIsAuthenticated);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const logout = async () => {
    setBusy(true); setError("");
    try {
      const refreshToken = await getRefreshToken();
      if (refreshToken) await logoutUser(refreshToken);
    } catch {
      // Sign out locally even when the network is unavailable.
    } finally {
      await clearTokens(); queryClient.clear(); clearUser(); setBusy(false); router.replace("/(auth)/onboarding");
    }
  };
  return <Page>
    <PageTitle>Profile</PageTitle>
    <Card><Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: "700" }}>Personal Information</Text><View style={{ gap: 12 }}><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Muted>Name</Muted><Text style={{ color: colors.text.primary }}>{user?.name ?? "—"}</Text></View><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Muted>Email</Muted><Text style={{ color: colors.text.primary }}>{user?.email ?? "—"}</Text></View></View></Card>
    <Card><Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: "700" }}>Connected Accounts</Text><Muted>No bank accounts connected. KLAR currently uses transactions you add manually.</Muted></Card>
    <Card><Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: "700" }}>Notifications & AI preferences</Text><Muted>These preferences aren't saved by the current backend yet.</Muted></Card>
    <Card><Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: "700" }}>Privacy & Security</Text><Muted>Your access and refresh tokens are stored securely on this device.</Muted><Text onPress={() => router.push("/(auth)/forgot-password")} style={{ color: colors.brand.purple, marginTop: 4 }}>Change password (not available yet)</Text></Card>
    <Card><Text style={{ color: colors.text.primary, fontSize: 17, fontWeight: "700" }}>Data Export</Text><Muted>Export isn't available through the current backend.</Muted></Card>
    {!!error && <Text style={{ color: colors.status.error }}>{error}</Text>}
    <Button title="Sign Out" variant="outline" loading={busy} onPress={logout} />
    <Muted>KLAR · EUR</Muted>
  </Page>;
}
