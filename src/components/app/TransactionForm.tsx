import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Card, Page, PageTitle } from "@/components/app/Screen";
import { useCreateTransaction, useUpdateTransaction } from "@/hooks/useTransactions";
import { Transaction, TransactionCategory, TransactionType, TRANSACTION_CATEGORIES } from "@/types/transaction";
import { parseEuroAmount } from "@/utils/currency";
import { colors } from "@/theme/colors";
import { apiErrorMessage } from "@/utils/apiError";

export function TransactionForm({ existing }: { existing?: Transaction }) {
  const router = useRouter();
  const create = useCreateTransaction();
  const update = useUpdateTransaction();
  const [title, setTitle] = useState(existing?.title ?? "");
  const [amountText, setAmountText] = useState(existing ? (existing.amount / 100).toFixed(2).replace(".", ",") : "");
  const [category, setCategory] = useState<TransactionCategory>(existing?.category ?? "Food & Dining");
  const [type, setType] = useState<TransactionType>(existing?.type ?? "expense");
  const [error, setError] = useState("");
  const isPending = create.isPending || update.isPending;

  useEffect(() => {
    if (create.isSuccess || update.isSuccess) router.back();
  }, [create.isSuccess, update.isSuccess, router]);

  const submit = () => {
    setError("");
    const amount = parseEuroAmount(amountText);
    if (title.trim().length < 3 || title.trim().length > 60) return setError("Use a title between 3 and 60 characters.");
    if (amount === null || amount > 9_999_999) return setError("Enter a positive amount, up to €99,999.99.");
    const input = { title: title.trim(), amount, category, type };
    if (existing) update.mutate({ id: existing._id, input }, { onError: (e) => setError(apiErrorMessage(e, "Couldn't update this transaction.")) });
    else create.mutate(input, { onError: (e) => setError(apiErrorMessage(e, "Couldn't save this transaction.")) });
  };

  return <Page>
    <PageTitle>{existing ? "Edit transaction" : "New transaction"}</PageTitle>
    <Card>
      <View><Label>Title</Label><Input value={title} onChangeText={setTitle} placeholder="e.g. Coffee" maxLength={60} /></View>
      <View><Label>Amount (€)</Label><Input value={amountText} onChangeText={setAmountText} placeholder="12,45" keyboardType="decimal-pad" /></View>
      <View><Label>Type</Label><View style={{ flexDirection: "row", gap: 10 }}>{(["expense", "income"] as const).map((value) => <Pressable key={value} onPress={() => setType(value)} style={{ flex: 1, alignItems: "center", padding: 13, borderRadius: 12, backgroundColor: value === type ? colors.brand.primary : colors.background.tertiary }}><Text style={{ color: colors.text.primary, fontWeight: "700" }}>{value === "expense" ? "Expense" : "Income"}</Text></Pressable>)}</View></View>
      <View><Label>Category</Label><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{TRANSACTION_CATEGORIES.map((value) => <Pressable key={value} onPress={() => setCategory(value)} style={{ paddingVertical: 9, paddingHorizontal: 12, borderRadius: 20, backgroundColor: value === category ? colors.brand.primary : colors.background.tertiary }}><Text style={{ color: colors.text.primary, fontSize: 13 }}>{value}</Text></Pressable>)}</View></View>
      {!!error && <Text style={{ color: colors.status.error }}>{error}</Text>}
      <Button title={existing ? "Save changes" : "Add transaction"} loading={isPending} onPress={submit} />
      <Text style={{ color: colors.text.secondary, fontSize: 12 }}>The transaction date is set automatically when you save.</Text>
    </Card>
  </Page>;
}
