import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { colors } from "@/theme/colors";
import { AuthBackground } from "@/theme/auth-backgraund";
import { Pacifico_400Regular, useFonts } from "@expo-google-fonts/pacifico";
import Logo from '@/components/ui/Logo'

export default function SplashScreen() {
  const [fontsLoaded] = useFonts({
    Pacifico_400Regular,
  });

  const router = useRouter();

  useEffect(() => {
    if (!fontsLoaded) return;

    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 1000);

    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1 }}>
      <AuthBackground />

      <View style={styles.centerContainer}>
        <Logo />
      </View>

      <View style={styles.bottomContainer}>
        <Text style={styles.text}>
          Klar. Because your finances should be
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  bottomContainer: {
  position: "absolute",
  bottom: 50,
  left: 0,
  right: 0,
  alignItems: "center",
},
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  logo: {
    borderRadius: 20,
    marginBottom: 20,
  },
  text: {
    color: colors.text.muted,
    fontSize: 12,
  },
});
