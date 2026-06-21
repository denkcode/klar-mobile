export interface AddTransactionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export type Inputs = {
  title: string;
  amount: number;
  category: string;
  type: string;
};
