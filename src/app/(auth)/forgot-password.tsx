import { Button } from "@/components/ui/Button";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.primary, padding: 24 }}>
      <View style={{ flex: 1, justifyContent: "center", gap: 16 }}>
        <Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "700" }}>Password recovery</Text>
        <Text style={{ color: colors.text.secondary, fontSize: 16, lineHeight: 24 }}>
          Password recovery isn't available yet because the KLAR backend does not have recovery endpoints. Contact support or return to sign in.
        </Text>
        <Button title="Back to sign in" onPress={() => router.replace("/(auth)/sign-in")} />
      </View>
    </SafeAreaView>
  );
}
