export type TransactionType = "income" | "pending" | "expense";
export type TransactionStatus = "pending" | "paid" | null;

export type Transaction = {
  id: string;
  type: TransactionType;
  name: string;
  concept: string;
  amount: number;
  total_amount: number | null;
  current_balance: number | null;
  open_date: string | null;
  last_payment_date: string | null;
  status: TransactionStatus;
  notes: string | null;
  created_at: string;
};

export type DashboardMetrics = {
  currentBalance: number;
  totalPending: number;
  monthlyIncome: number;
  monthlyExpenses: number;
};

export type TransactionFilters = {
  type: "all" | TransactionType;
  status: "all" | "pending" | "paid";
  month: string;
};

export type TransactionFormState = {
  success: boolean;
  message: string;
};
