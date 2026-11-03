import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Card, Muted, Page, PageTitle, StateMessage } from "@/components/app/Screen";
import { useDeleteTransaction, useTransaction } from "@/hooks/useTransactions";
import { formatMoney } from "@/utils/currency";
import { formatTransactionDate } from "@/utils/date";
import { colors } from "@/theme/colors";

export default function TransactionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const query = useTransaction(id);
  const remove = useDeleteTransaction();
  const transaction = query.data;

  const confirmDelete = () => Alert.alert("Delete transaction?", "This action can't be undone.", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: () => remove.mutate(id, { onSuccess: () => router.replace("/(app)/(tabs)/transactions"), onError: () => Alert.alert("Couldn't delete", "Try again when you have a connection.") }) },
  ]);

  return <Page>
    <PageTitle>Transaction</PageTitle>
    {query.isPending ? <Card><Muted>Loading transaction…</Muted></Card> : query.isError || !transaction ? <StateMessage title="Transaction not found" message="It may have been removed or belongs to another account." retry={() => query.refetch()} /> : <>
      <Card style={{ alignItems: "center", paddingVertical: 26 }}>
        <Muted>{transaction.category} · {transaction.type}</Muted>
        <Text style={{ fontSize: 30, fontWeight: "800", color: colors.text.primary }}>{transaction.type === "income" ? "+" : "−"}{formatMoney(transaction.amount)}</Text>
        <Text style={{ fontSize: 19, fontWeight: "700", color: colors.text.primary }}>{transaction.title}</Text>
      </Card>
      <Card><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Muted>Date</Muted><Text style={{ color: colors.text.primary }}>{formatTransactionDate(transaction.date)}</Text></View><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Muted>Category</Muted><Text style={{ color: colors.text.primary }}>{transaction.category}</Text></View><View style={{ flexDirection: "row", justifyContent: "space-between" }}><Muted>Type</Muted><Text style={{ color: colors.text.primary }}>{transaction.type}</Text></View></Card>
      <Button title="Edit transaction" onPress={() => router.push(`/(app)/transaction/edit/${transaction._id}`)} />
      <Button title={remove.isPending ? "Deleting…" : "Delete transaction"} variant="outline" disabled={remove.isPending} onPress={confirmDelete} />
    </>}
  </Page>;
}
