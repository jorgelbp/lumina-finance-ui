import { AppShell } from "@/components/app-shell";
import { HistoryFilters } from "@/components/history-filters";
import { SetupNotice } from "@/components/setup-notice";
import { TransactionList } from "@/components/transaction-list";
import {
  getAllTransactions,
  getFinanceData,
  getHistoryMonthOptions,
  parseMonthFilter,
  parseStatusFilter,
  parseTypeFilter,
} from "@/lib/finance";

type HistoryPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HistoryPage({ searchParams }: HistoryPageProps) {
  const params = await searchParams;
  const filters = {
    type: parseTypeFilter(
      typeof params.type === "string" ? params.type : undefined,
    ),
    status: parseStatusFilter(
      typeof params.status === "string" ? params.status : undefined,
    ),
    month: parseMonthFilter(
      typeof params.month === "string" ? params.month : undefined,
    ),
  };

  const { transactions, error } = await getFinanceData(filters);
  const allData = await getAllTransactions();
  const months = getHistoryMonthOptions(allData.transactions);

  return (
    <AppShell
      title="History"
      subtitle="Filter the ledger by type, status, and month without leaving the main flow."
    >
      {error ? <SetupNotice message={error} /> : null}
      <HistoryFilters filters={filters} months={months} />
      <TransactionList
        transactions={transactions}
        emptyMessage="No transactions match the selected filters."
      />
    </AppShell>
  );
}
