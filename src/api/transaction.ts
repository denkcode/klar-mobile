import apiClient from "@/api/client";
import { AnalyticsSummary, Summary } from "@/types/summary";
import {
  Transaction,
  TransactionCategory,
  TransactionInput,
} from "@/types/transaction";

export type TransactionFilters = {
  search?: string;
  type?: "expense" | "income";
  category?: TransactionCategory;
  page?: number;
  perPage?: number;
};

export async function getTransactions(
  filters: TransactionFilters = {},
): Promise<Transaction[]> {
  const { data } = await apiClient.get<Transaction[]>("/api/transactions", {
    params: filters,
  });
  return data;
}

export async function getTransaction(id: string): Promise<Transaction> {
  const { data } = await apiClient.get<Transaction>(`/api/transactions/${id}`);
  return data;
}

export async function createTransaction(
  input: TransactionInput,
): Promise<Transaction> {
  const { data } = await apiClient.post<Transaction>(
    "/api/transactions",
    input,
  );
  return data;
}

export async function updateTransaction(
  id: string,
  input: TransactionInput,
): Promise<Transaction> {
  const { data } = await apiClient.patch<Transaction>(
    `/api/transactions/${id}`,
    input,
  );
  return data;
}

export async function deleteTransaction(id: string): Promise<void> {
  await apiClient.delete(`/api/transactions/${id}`);
}

export async function getSummary(): Promise<Summary> {
  const { data } = await apiClient.get<Summary>("/api/transactions/summary");
  return data;
}

export async function getAnalytics(): Promise<AnalyticsSummary> {
  const { data } = await apiClient.get<AnalyticsSummary>(
    "/api/transactions/analytics",
  );
  return data;
}
