export interface Summary {
  totalExpense: number;
  totalIncome: number;
  balance: number;
  monthlyExpensesByCategory: Record<string, number>;
}

export interface AnalyticsSummary {
  monthlySpending: { month: string; amount: number }[];
  categorySpending: { _id: { category: string; month: string }; amount: number }[];
  currentCategorySpending: { _id: { category: string; month: string }; amount: number }[];
  previousCategorySpending: { _id: { category: string; month: string }; amount: number }[];
  totalCurrentMonthSpending: number;
  categoryBreakdown: { category: string; amount: number; previousAmount: number }[];
}
