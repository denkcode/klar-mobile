import { ImageBackground, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { useRouter } from "expo-router";
// =
export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("@/assets/images/onboardingMobile.png")}
      resizeMode="contain"
      style={{ flex: 1 }}
    >
      <View style={{flex: 1, justifyContent: "flex-end",  padding: 24}}>
        <Button style={{}} title="Get Started" variant="default" onPress={() => router.push('/sign-in')} />
      </View>
    </ImageBackground>
  );
}
