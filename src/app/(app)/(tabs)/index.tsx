import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Card, Muted, Page, PageTitle, StateMessage } from "@/components/app/Screen";
import { TransactionRow } from "@/components/app/TransactionRow";
import { useSummary, useTransactions } from "@/hooks/useTransactions";
import { useAuthStore } from "@/store/auth.store";
import { colors } from "@/theme/colors";
import { formatMoney } from "@/utils/currency";

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const summary = useSummary();
  const transactions = useTransactions({ page: 1, perPage: 5 });
  const total = summary.data;

  return (
    <Page>
      <PageTitle eyebrow="Good morning,">{user?.name || "KLAR user"}</PageTitle>
      {summary.isPending ? <Card><Muted>Loading your balance…</Muted></Card> : summary.isError ? <StateMessage title="Couldn't load your balance" message="Check your connection and try again." retry={() => summary.refetch()} /> : (
        <Card style={{ alignItems: "center", paddingVertical: 24 }}>
          <Muted>Total Balance</Muted>
          <Text style={{ fontSize: 32, fontWeight: "800", color: colors.text.primary }}>{formatMoney(total?.balance ?? 0)}</Text>
          <Muted>All recorded income minus expenses</Muted>
        </Card>
      )}
      {total && <View style={{ flexDirection: "row", gap: 10 }}>
        <Card style={{ flex: 1, padding: 14 }}><Muted>↓ Income</Muted><Text style={{ fontWeight: "700", color: colors.status.success }}>{formatMoney(total.totalIncome)}</Text></Card>
        <Card style={{ flex: 1, padding: 14 }}><Muted>↑ Expenses</Muted><Text style={{ fontWeight: "700", color: colors.status.error }}>{formatMoney(total.totalExpense)}</Text></Card>
        <Card style={{ flex: 1, padding: 14 }}><Muted>Net balance</Muted><Text style={{ fontWeight: "700", color: colors.brand.purple }}>{formatMoney(total.balance)}</Text></Card>
      </View>}
      <Card style={{ backgroundColor: colors.brand.purple }}>
        <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>✦ KLAR AI Insight</Text>
        <Text style={{ color: "white", lineHeight: 21 }}>Personalized AI insights will appear here when the KLAR AI service is available.</Text>
        <Muted>AI insights are not connected yet.</Muted>
      </Card>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ fontSize: 19, fontWeight: "700", color: colors.text.primary }}>Spending Categories</Text><Muted>This month</Muted></View>
      {total && Object.entries(total.monthlyExpensesByCategory).length === 0 ? <Card><Muted>No expenses recorded this month.</Muted></Card> : Object.entries(total?.monthlyExpensesByCategory ?? {}).map(([category, amount]) => {
        const max = Math.max(...Object.values(total?.monthlyExpensesByCategory ?? { total: amount }), 1);
        return <Card key={category} style={{ paddingVertical: 12 }}><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Text style={{ color: colors.text.primary }}>{category}</Text><Muted>{formatMoney(amount)}</Muted></View><View style={{ height: 7, backgroundColor: colors.background.tertiary, borderRadius: 9 }}><View style={{ width: `${Math.max(3, (amount / max) * 100)}%`, height: 7, borderRadius: 9, backgroundColor: colors.brand.primary }} /></View></Card>;
      })}
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ fontSize: 19, fontWeight: "700", color: colors.text.primary }}>Recent Transactions</Text><Text onPress={() => router.push("/(app)/(tabs)/transactions")} style={{ color: colors.brand.purple, fontWeight: "700" }}>See all</Text></View>
      <Card style={{ gap: 0 }}>
        {transactions.isPending ? <Muted>Loading transactions…</Muted> : transactions.isError ? <StateMessage title="Couldn't load transactions" message="Try again in a moment." retry={() => transactions.refetch()} /> : transactions.data?.length ? transactions.data.slice(0, 5).map((item) => <TransactionRow key={item._id} item={item} onPress={() => router.push(`/(app)/transaction/${item._id}`)} />) : <Muted>No transactions yet. Add your first one.</Muted>}
      </Card>
      <Button title="＋ Add transaction" onPress={() => router.push("/(app)/transaction/new")} />
    </Page>
  );
}
