import { Text, View } from "react-native";
import { Card, Muted, Page, PageTitle } from "@/components/app/Screen";
import { colors } from "@/theme/colors";

export default function AssistantScreen() {
  return <Page>
    <PageTitle>KLAR AI</PageTitle>
    <Muted>Your personal finance assistant</Muted>
    <Card style={{ backgroundColor: colors.brand.purple, paddingVertical: 22 }}>
      <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>✦ KLAR AI isn't connected yet</Text>
      <Text style={{ color: "white", lineHeight: 22 }}>The web mockup shows an AI chat, but the current backend has no AI endpoint. Transaction tracking, home totals, and analytics are available now.</Text>
    </Card>
    <View style={{ gap: 10 }}>{["Where can I save this month?", "What changed from last month?", "Show my subscriptions"].map((prompt) => <Card key={prompt}><Text style={{ color: colors.text.secondary }}>{prompt}</Text></Card>)}</View>
  </Page>;
}
