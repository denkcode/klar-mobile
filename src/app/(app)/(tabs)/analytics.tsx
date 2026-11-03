import { Text, View } from "react-native";
import { Card, Muted, Page, PageTitle, StateMessage } from "@/components/app/Screen";
import { useAnalytics } from "@/hooks/useTransactions";
import { colors } from "@/theme/colors";
import { formatMoney } from "@/utils/currency";
import { formatMonth } from "@/utils/date";

export default function AnalyticsScreen() {
  const query = useAnalytics();
  const data = query.data;
  const max = Math.max(1, ...(data?.monthlySpending.map((item) => item.amount) ?? [1]));
  return <Page>
    <PageTitle>Analytics</PageTitle>
    {query.isPending ? <Card><Muted>Loading analytics…</Muted></Card> : query.isError ? <StateMessage title="Analytics unavailable" message="Check your connection and try again." retry={() => query.refetch()} /> : <>
      <Card>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}><Text style={{ fontSize: 17, fontWeight: "700", color: colors.text.primary }}>Monthly Spending</Text><Muted>Last 6 months</Muted></View>
        <View style={{ height: 190, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-around", gap: 8, paddingTop: 12 }}>
          {data?.monthlySpending.slice(-6).map((item) => <View key={item.month} style={{ flex: 1, height: "100%", justifyContent: "flex-end", alignItems: "center", gap: 7 }}><View style={{ width: "72%", minHeight: 4, height: `${Math.max(3, (item.amount / max) * 100)}%`, backgroundColor: item === data.monthlySpending[data.monthlySpending.length - 1] ? colors.brand.primary : "#E8E6DE", borderRadius: 7 }} /><Text style={{ color: colors.text.secondary, fontSize: 11 }}>{formatMonth(item.month)}</Text></View>)}
        </View>
        <Text style={{ color: colors.text.primary, fontSize: 22, fontWeight: "800" }}>{formatMoney(data?.totalCurrentMonthSpending ?? 0)} <Text style={{ fontSize: 13, fontWeight: "400", color: colors.text.secondary }}>this month</Text></Text>
      </Card>
      <Card><Text style={{ fontSize: 17, fontWeight: "700", color: colors.text.primary }}>Category Breakdown</Text>
        {(data?.categoryBreakdown ?? []).length ? data?.categoryBreakdown.map((item, index) => {
          const percent = data.totalCurrentMonthSpending ? Math.round((item.amount / data.totalCurrentMonthSpending) * 100) : 0;
          const largest = Math.max(1, ...data.categoryBreakdown.map((entry) => entry.amount));
          const change = item.previousAmount ? Math.round(((item.amount - item.previousAmount) / item.previousAmount) * 100) : null;
          return <View key={item.category} style={{ gap: 6, paddingVertical: 9 }}><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Text style={{ color: colors.text.primary, fontWeight: "600" }}>{item.category}</Text><Text style={{ color: colors.text.primary, fontWeight: "700" }}>{formatMoney(item.amount)} <Text style={{ color: colors.text.secondary, fontWeight: "400" }}>{percent}%</Text></Text></View><View style={{ height: 7, backgroundColor: colors.background.tertiary, borderRadius: 8 }}><View style={{ height: 7, width: `${Math.max(2, (item.amount / largest) * 100)}%`, backgroundColor: ["#EE9E00", "#4186F5", "#F03670", "#6251E8", "#16A765"][index % 5], borderRadius: 8 }} /></View><Muted>{change === null ? "No previous month comparison" : `${change >= 0 ? "+" : ""}${change}% from previous month`}</Muted></View>;
        }) : <Muted>No expense data yet.</Muted>}
      </Card>
      <Card style={{ backgroundColor: colors.brand.purple }}><Text style={{ color: "white", fontSize: 17, fontWeight: "700" }}>✦ KLAR AI Insights</Text><Text style={{ color: "white", lineHeight: 21 }}>Automated explanations and suggestions will be available once KLAR AI is connected.</Text></Card>
    </>}
  </Page>;
}
