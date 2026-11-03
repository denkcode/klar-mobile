import { useLocalSearchParams } from "expo-router";
import { Card, Muted, Page, PageTitle } from "@/components/app/Screen";
import { TransactionForm } from "@/components/app/TransactionForm";
import { useTransaction } from "@/hooks/useTransactions";

export default function EditTransactionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const query = useTransaction(id);
  if (query.isPending) return <Page><PageTitle>Edit transaction</PageTitle><Card><Muted>Loading transaction…</Muted></Card></Page>;
  if (!query.data) return <Page><PageTitle>Edit transaction</PageTitle><Card><Muted>Transaction not found or couldn't be loaded.</Muted></Card></Page>;
  return <TransactionForm existing={query.data} />;
}
