import { PendingCard } from "@/components/pending-card";
import { Transaction } from "@/lib/types";

type PendingListProps = {
  transactions: Transaction[];
};

export function PendingList({ transactions }: PendingListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-[2rem] bg-white p-6 text-sm text-slate-500 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
        No pending payments right now.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <PendingCard key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
}
