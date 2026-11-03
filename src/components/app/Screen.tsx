import { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/theme/colors";

export function Page({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const content = <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30, gap: 18 }}>{children}</View>;
  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background.primary }}>
      {scroll ? <ScrollView keyboardShouldPersistTaps="handled">{content}</ScrollView> : content}
    </SafeAreaView>
  );
}

export function PageTitle({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return <View style={{ gap: 3 }}>{eyebrow ? <Text style={{ color: colors.text.secondary, fontSize: 14 }}>{eyebrow}</Text> : null}<Text style={{ color: colors.text.primary, fontSize: 28, fontWeight: "700" }}>{children}</Text></View>;
}

export function Card({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[{ backgroundColor: colors.background.secondary, borderRadius: 20, padding: 18, gap: 12 }, style]}>{children}</View>;
}

export function Muted({ children }: { children: ReactNode }) {
  return <Text style={{ color: colors.text.secondary, fontSize: 13 }}>{children}</Text>;
}

export function StateMessage({ title, message, retry }: { title: string; message: string; retry?: () => void }) {
  return <View style={{ padding: 20, gap: 8, alignItems: "center" }}><Text style={{ fontSize: 17, fontWeight: "700", color: colors.text.primary }}>{title}</Text><Text style={{ textAlign: "center", color: colors.text.secondary }}>{message}</Text>{retry ? <Text onPress={retry} style={{ color: colors.brand.purple, fontWeight: "700", padding: 8 }}>Try again</Text> : null}</View>;
}
