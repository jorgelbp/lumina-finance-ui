import { deleteTransaction } from "@/app/actions";
import { DeleteTransactionButton } from "@/components/delete-transaction-button";
import { ArrowDownLeft, ArrowUpRight, Clock3 } from "lucide-react";

import { Transaction } from "@/lib/types";
import {
  cn,
  formatCurrency,
  formatDate,
  getPendingRemaining,
  getTransactionDisplayAmount,
  getTransactionTimestamp,
} from "@/lib/utils";

type TransactionListProps = {
  transactions: Transaction[];
  emptyMessage: string;
};

export function TransactionList({
  transactions,
  emptyMessage,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-[2rem] bg-white p-6 text-sm text-slate-500 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => {
        const isIncome = transaction.type === "income";
        const isPending = transaction.type === "pending";
        const amount = getTransactionDisplayAmount(transaction);

        return (
          <article
            key={transaction.id}
            className="rounded-[1.75rem] bg-white p-4 shadow-[0_16px_32px_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full",
                    isIncome && "bg-emerald-100 text-emerald-700",
                    !isIncome && !isPending && "bg-rose-100 text-rose-700",
                    isPending && "bg-slate-100 text-slate-700",
                  )}
                >
                  {isIncome ? (
                    <ArrowDownLeft className="h-5 w-5" />
                  ) : isPending ? (
                    <Clock3 className="h-5 w-5" />
                  ) : (
                    <ArrowUpRight className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-slate-950">{transaction.name}</p>
                  <p className="text-sm text-slate-500">{transaction.concept}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                    {formatDate(getTransactionTimestamp(transaction))}
                    {isPending
                      ? ` • ${transaction.status === "paid" ? "Paid" : "Pending"}`
                      : ` • ${transaction.type}`}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      isIncome &&
                        "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]",
                      !isIncome &&
                        !isPending &&
                        "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.4)]",
                      isPending && "bg-slate-400",
                    )}
                  />
                  <p
                    className={cn(
                      "font-[family-name:var(--font-manrope)] text-lg font-extrabold tracking-[-0.04em]",
                      isIncome && "text-emerald-700",
                      !isIncome && !isPending && "text-rose-700",
                      isPending && "text-slate-700",
                    )}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(amount)}
                  </p>
                </div>
                {isPending ? (
                  <p className="mt-1 text-xs text-slate-500">
                    Remaining {formatCurrency(getPendingRemaining(transaction))}
                  </p>
                ) : null}
              </div>
            </div>

            <form action={deleteTransaction} className="mt-4 flex justify-end">
              <input type="hidden" name="id" value={transaction.id} />
              <DeleteTransactionButton />
            </form>
          </article>
        );
      })}
    </div>
  );
}
