import { AppShell } from "@/components/app-shell";
import { PendingList } from "@/components/pending-list";
import { SetupNotice } from "@/components/setup-notice";
import { getFinanceData } from "@/lib/finance";

export default async function PendingPage() {
  const { pendingTransactions, error } = await getFinanceData();

  return (
    <AppShell
      title="Pending payments"
      subtitle="Update remaining balances or mark an obligation as fully paid."
    >
      {error ? <SetupNotice message={error} /> : null}
      <PendingList transactions={pendingTransactions} />
    </AppShell>
  );
}
