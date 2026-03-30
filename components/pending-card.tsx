"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { deleteTransaction } from "@/app/actions";
import { DeleteTransactionButton } from "@/components/delete-transaction-button";
import { PendingCollectForm } from "@/components/pending-collect-form";
import { PendingUpdateForm } from "@/components/pending-update-form";
import { Transaction } from "@/lib/types";
import { formatCurrency, formatDate, getPendingRemaining } from "@/lib/utils";

export function PendingCard({ transaction }: { transaction: Transaction }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="rounded-[2rem] bg-white p-5 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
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

      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-slate-100 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:bg-slate-200"
      >
        {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        {expanded ? "Hide actions" : "Expand actions"}
      </button>

      {expanded ? (
        <div className="mt-3">
          <PendingUpdateForm transaction={transaction} />
          <PendingCollectForm transaction={transaction} />
          <form action={deleteTransaction} className="mt-3 flex justify-end">
            <input type="hidden" name="id" value={transaction.id} />
            <DeleteTransactionButton label="Delete pending" />
          </form>
        </div>
      ) : null}
    </article>
  );
}
