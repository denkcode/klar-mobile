import { View, Text } from "react-native";
import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/store/auth.store";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Logo from "@/components/ui/Logo";

export default function SignIn() {
  const setUser = useAuthStore((state) => state.setUser);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState("");

  const handleForgotPassword = () => router.push("/forgot-password");
  const handleClickSignUp = () => router.push("/sign-up");

  return (
    <SafeAreaView className="flex-1 px-6 items-center bg-white">
      <View className="items-center pt-4">
        <Logo size={30} />
      </View>
      <View className="flex-1 px-6 justify-start pt-8">
        <Text className="font-semibold text-3xl text-gray-900 mb-2">
          Welcome back
        </Text>
        <Text className="text-base font-normal text-gray-600 mb-6">
          Enter your credentials to continue
        </Text>

        <View className="gap-4">
          <View>
            <Label className="font-medium text-sm text-gray-700 mb-2">
              Email
            </Label>
            <Input
              value={email}
              onChangeText={setEmail}
              className="w-full rounded-lg p-4 border border-gray-300"
              placeholder="Enter your email"
            />
          </View>

          <View>
            <Label className="font-medium text-sm text-gray-700 mb-2">
              Password
            </Label>
            <Input
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              className="w-full rounded-lg p-4 border border-gray-300"
              placeholder="Enter your password"
            />
          </View>

          <Button
            title="Forgot Password"
            onPress={handleForgotPassword}
            variant="ghost"
          />

          <Button
            disabled={isLoading}
            variant="default"
            title="Sign In"
          />

          {isError && (
            <Text className="text-red-500 text-center">{isError}</Text>
          )}

          <View className="flex-row justify-center gap-2 mt-4">
            <Text className="text-gray-600">Don't have an account?</Text>
            <Button
              title="Sign Up for free"
              onPress={handleClickSignUp}
              variant="ghost"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
