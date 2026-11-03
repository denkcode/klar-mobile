import { createUser } from "@/api/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import Logo from "@/components/ui/Logo";
import { saveTokens } from "@/services/tokenStorage";
import { useAuthStore } from "@/store/auth.store";
import { colors } from "@/theme/colors";
import { apiErrorMessage } from "@/utils/apiError";
import { queryClient } from "@/api/queryClient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    if (!name.trim() || !email.trim() || password.length < 8) {
      setError("Enter your name and email. Password must have at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const result = await createUser({ name: name.trim(), email: email.trim(), password });
      await saveTokens(result.accessToken, result.refreshToken);
      queryClient.clear();
      setUser(result.user);
      router.replace("/(app)/(tabs)");
    } catch (e) {
      setError(apiErrorMessage(e, "We couldn't create your account. Check the details or try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: "center", marginTop: 24, marginBottom: 48 }}><Logo size={30} /></View>
        <Text style={{ color: colors.text.primary, fontSize: 30, fontWeight: "700", marginBottom: 8 }}>Create account</Text>
        <Text style={{ color: colors.text.secondary, fontSize: 16, marginBottom: 28 }}>Start understanding your money.</Text>
        <View style={{ gap: 16 }}>
          <View><Label>Name</Label><Input value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" /></View>
          <View><Label>Email</Label><Input value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" /></View>
          <View><Label>Password</Label><Input value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry /></View>
          {!!error && <Text style={{ color: colors.status.error }}>{error}</Text>}
          <Button title="Create account" loading={loading} onPress={submit} />
          <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8 }}>
            <Text style={{ color: colors.text.secondary }}>Already have an account?</Text>
            <Button title="Sign in" variant="ghost" onPress={() => router.replace("/(auth)/sign-in")} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
