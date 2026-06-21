export interface Expense {
    _id?: string;
    title: string;
    amount: number;
    category: string;
    type: string;
    date: string;
}

export interface ExpenseListProps {
    expenses: Expense[]
}

export type AddExpenseFormProps = {
    onAddExpense?: (expense: Expense) => void
}

export type ExpensesItemProps = {
    params: Promise<{id: string}>
}