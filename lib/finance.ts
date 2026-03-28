import { createSupabaseServerClient, hasSupabaseEnv } from "@/lib/supabase";
import {
  DashboardMetrics,
  Transaction,
  TransactionFilters,
  TransactionType,
} from "@/lib/types";
import { getCurrentMonth, getTransactionDisplayAmount, getTransactionTimestamp } from "@/lib/utils";

type QueryResult = {
  metrics: DashboardMetrics;
  transactions: Transaction[];
  pendingTransactions: Transaction[];
  error: string | null;
};

type TransactionQueryResult = {
  transactions: Transaction[];
  error: string | null;
};

function isInSelectedMonth(value: string, month: string) {
  return value.slice(0, 7) === month;
}

function buildMetrics(transactions: Transaction[], month: string): DashboardMetrics {
  let currentBalance = 0;
  let totalPending = 0;
  let monthlyIncome = 0;
  let monthlyExpenses = 0;

  for (const transaction of transactions) {
    const timestamp = getTransactionTimestamp(transaction);

    if (transaction.type === "income") {
      currentBalance += transaction.amount;
      if (isInSelectedMonth(timestamp, month)) monthlyIncome += transaction.amount;
      continue;
    }

    if (transaction.type === "expense") {
      currentBalance -= transaction.amount;
      if (isInSelectedMonth(timestamp, month)) monthlyExpenses += transaction.amount;
      continue;
    }

    const total = transaction.total_amount ?? transaction.amount;
    const remaining = transaction.current_balance ?? total;
    const paidAmount = transaction.status === "paid" ? total : Math.max(total - remaining, 0);

    totalPending += transaction.status === "paid" ? 0 : remaining;
    currentBalance -= paidAmount;

    if (isInSelectedMonth(timestamp, month)) monthlyExpenses += paidAmount;
  }

  return {
    currentBalance,
    totalPending,
    monthlyIncome,
    monthlyExpenses,
  };
}

function applyHistoryFilters(transactions: Transaction[], filters: TransactionFilters) {
  return transactions.filter((transaction) => {
    const timestamp = getTransactionTimestamp(transaction);

    if (filters.type !== "all" && transaction.type !== filters.type) return false;

    if (filters.status !== "all") {
      const resolvedStatus =
        transaction.type === "pending" ? transaction.status ?? "pending" : "paid";

      if (resolvedStatus !== filters.status) return false;
    }

    return isInSelectedMonth(timestamp, filters.month);
  });
}

export async function getFinanceData(
  filters: Partial<TransactionFilters> = {},
): Promise<QueryResult> {
  const month = filters.month ?? getCurrentMonth();
  const resolvedFilters: TransactionFilters = {
    type: filters.type ?? "all",
    status: filters.status ?? "all",
    month,
  };

  if (!hasSupabaseEnv()) {
    return {
      metrics: {
        currentBalance: 0,
        totalPending: 0,
        monthlyIncome: 0,
        monthlyExpenses: 0,
      },
      transactions: [],
      pendingTransactions: [],
      error: "Add your Supabase environment variables to start using the app.",
    };
  }

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const transactions = (data ?? []) as Transaction[];
    const metrics = buildMetrics(transactions, month);
    const filteredTransactions = applyHistoryFilters(transactions, resolvedFilters);
    const pendingTransactions = transactions.filter(
      (transaction) =>
        transaction.type === "pending" && (transaction.status ?? "pending") !== "paid",
    );

    return {
      metrics,
      transactions: filteredTransactions,
      pendingTransactions,
      error: null,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load transactions.";

    return {
      metrics: {
        currentBalance: 0,
        totalPending: 0,
        monthlyIncome: 0,
        monthlyExpenses: 0,
      },
      transactions: [],
      pendingTransactions: [],
      error: message,
    };
  }
}

export async function getAllTransactions(): Promise<TransactionQueryResult> {
  if (!hasSupabaseEnv()) {
    return {
      transactions: [],
      error: "Add your Supabase environment variables to start using the app.",
    };
  }

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return {
      transactions: (data ?? []) as Transaction[],
      error: null,
    };
  } catch (error) {
    return {
      transactions: [],
      error: error instanceof Error ? error.message : "Unable to load transactions.",
    };
  }
}

export function getHistoryMonthOptions(transactions: Transaction[]) {
  const months = new Set<string>();

  for (const transaction of transactions) {
    months.add(getTransactionTimestamp(transaction).slice(0, 7));
  }

  if (months.size === 0) months.add(getCurrentMonth());

  return [...months].sort().reverse();
}

export function parseTypeFilter(value: string | undefined): TransactionFilters["type"] {
  const allowed: Array<TransactionFilters["type"]> = ["all", "income", "pending", "expense"];
  return allowed.includes(value as TransactionType | "all")
    ? (value as TransactionFilters["type"])
    : "all";
}

export function parseStatusFilter(value: string | undefined): TransactionFilters["status"] {
  const allowed: Array<TransactionFilters["status"]> = ["all", "pending", "paid"];
  return allowed.includes(value as TransactionFilters["status"])
    ? (value as TransactionFilters["status"])
    : "all";
}

export function parseMonthFilter(value: string | undefined) {
  if (!value) return getCurrentMonth();

  const parts = value.split("-");
  if (parts.length !== 2) return getCurrentMonth();
  if (parts[0].length !== 4 || parts[1].length !== 2) return getCurrentMonth();

  return value;
}
