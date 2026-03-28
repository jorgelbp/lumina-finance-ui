import { CheckCircle2 } from "lucide-react";

import { markPendingAsPaid, updatePendingBalance } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";
import { Transaction } from "@/lib/types";
import { formatCurrency, formatDate, getPendingRemaining } from "@/lib/utils";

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
        <article
          key={transaction.id}
          className="rounded-[2rem] bg-white p-5 shadow-[0_16px_32px_rgba(15,23,42,0.04)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.04em] text-slate-950">
                {transaction.name}
              </p>
              <p className="mt-1 text-sm text-slate-500">{transaction.concept}</p>
            </div>
            <div className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-600">
              Pending
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-[1.5rem] bg-slate-50 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Total
              </p>
              <p className="mt-2 font-[family-name:var(--font-manrope)] text-xl font-extrabold tracking-[-0.04em] text-slate-950">
                {formatCurrency(transaction.total_amount ?? transaction.amount)}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-slate-50 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Remaining
              </p>
              <p className="mt-2 font-[family-name:var(--font-manrope)] text-xl font-extrabold tracking-[-0.04em] text-slate-950">
                {formatCurrency(getPendingRemaining(transaction))}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-slate-400">
            Opened {formatDate(transaction.open_date)}
          </p>

          <form action={updatePendingBalance} className="mt-5 space-y-3">
            <input type="hidden" name="id" value={transaction.id} />
            <div className="grid gap-3">
              <input
                type="number"
                name="current_balance"
                min="0"
                step="0.01"
                defaultValue={getPendingRemaining(transaction)}
                className="h-14 rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
              />
              <input
                type="datetime-local"
                name="last_payment_date"
                className="h-14 rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
              />
            </div>
            <SubmitButton label="Update balance" pendingLabel="Updating..." />
          </form>

          <form action={markPendingAsPaid} className="mt-3">
            <input type="hidden" name="id" value={transaction.id} />
            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-100 px-4 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-800 transition hover:bg-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark as paid
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
