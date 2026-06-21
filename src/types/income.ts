export interface Income {
    _id?: string;
    title: string;
    amount: number;
    category: string;
    type: string;
}

export interface IncomeProps {
    incomes: Income[]
}