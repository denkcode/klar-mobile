import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTransaction,
  deleteTransaction,
  getAnalytics,
  getSummary,
  getTransaction,
  getTransactions,
  TransactionFilters,
  updateTransaction,
} from "@/api/transaction";
import { TransactionInput } from "@/types/transaction";

export const transactionKeys = {
  all: ["transactions"] as const,
  list: (filters: TransactionFilters) => ["transactions", "list", filters] as const,
  detail: (id: string) => ["transactions", "detail", id] as const,
  summary: ["transactions", "summary"] as const,
  analytics: ["transactions", "analytics"] as const,
};

export const useTransactions = (filters: TransactionFilters = {}) =>
  useQuery({ queryKey: transactionKeys.list(filters), queryFn: () => getTransactions(filters) });

export const useTransaction = (id: string) =>
  useQuery({ queryKey: transactionKeys.detail(id), queryFn: () => getTransaction(id), enabled: Boolean(id) });

export const useSummary = () => useQuery({ queryKey: transactionKeys.summary, queryFn: getSummary });
export const useAnalytics = () => useQuery({ queryKey: transactionKeys.analytics, queryFn: getAnalytics });

function useInvalidateFinancialData() {
  const queryClient = useQueryClient();
  return () => Promise.all([
    queryClient.invalidateQueries({ queryKey: transactionKeys.all }),
    queryClient.invalidateQueries({ queryKey: transactionKeys.summary }),
    queryClient.invalidateQueries({ queryKey: transactionKeys.analytics }),
  ]);
}

export function useCreateTransaction() {
  const invalidate = useInvalidateFinancialData();
  return useMutation({ mutationFn: (input: TransactionInput) => createTransaction(input), onSuccess: invalidate });
}

export function useUpdateTransaction() {
  const invalidate = useInvalidateFinancialData();
  return useMutation({ mutationFn: ({ id, input }: { id: string; input: TransactionInput }) => updateTransaction(id, input), onSuccess: invalidate });
}

export function useDeleteTransaction() {
  const invalidate = useInvalidateFinancialData();
  return useMutation({ mutationFn: (id: string) => deleteTransaction(id), onSuccess: invalidate });
}
