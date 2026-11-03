export const TRANSACTION_CATEGORIES = [
  "Food & Dining",
  "Transport",
  "Groceries",
  "Subscriptions",
  "Entertainment",
  "Shopping",
  "Bills",
] as const;

export type TransactionCategory = (typeof TRANSACTION_CATEGORIES)[number];
export type TransactionType = "expense" | "income";

export type TransactionInput = {
  title: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
};

export type Transaction = TransactionInput & {
  _id: string;
  userId: string;
  date: string;
  createdAt: string;
  updatedAt: string;
};
