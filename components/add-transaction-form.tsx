"use client";

import { useActionState, useEffect, useState } from "react";

import { createTransaction } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";
import { TransactionFormState, TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";

const defaultState: TransactionFormState = {
  success: false,
  message: "",
};

const transactionTypes: Array<{
  value: TransactionType;
  label: string;
  helper: string;
}> = [
  {
    value: "income",
    label: "Income",
    helper: "Money received from clients or any source.",
  },
  {
    value: "expense",
    label: "Expense",
    helper: "Cash that already left your account.",
  },
  {
    value: "pending",
    label: "Pending",
    helper: "Bills or commitments you still need to finish paying.",
  },
];

export function AddTransactionForm({
  initialType = "income",
}: {
  initialType?: TransactionType;
}) {
  const [type, setType] = useState<TransactionType>(initialType);
  const [state, formAction] = useActionState(createTransaction, defaultState);

  useEffect(() => {
    if (state.success) {
      const form = document.getElementById("transaction-form") as HTMLFormElement | null;
      form?.reset();
      setType(initialType);
    }
  }, [initialType, state.success]);

  return (
    <form
      id="transaction-form"
      action={formAction}
      className="space-y-5 rounded-[2rem] bg-white p-5 shadow-[0_16px_32px_rgba(15,23,42,0.04)]"
    >
      <div className="space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
          Transaction type
        </p>
        <div className="grid grid-cols-3 gap-2">
          {transactionTypes.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setType(item.value)}
              className={cn(
                "rounded-[1.5rem] px-3 py-4 text-left transition active:scale-[0.98]",
                type === item.value
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200",
              )}
            >
              <span className="block font-[family-name:var(--font-manrope)] text-base font-bold">
                {item.label}
              </span>
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-500">
          {transactionTypes.find((item) => item.value === type)?.helper}
        </p>
      </div>

      <input type="hidden" name="type" value={type} />

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-600">Amount</span>
        <input
          name="amount"
          type="number"
          min="0"
          step="0.01"
          required
          placeholder="0.00"
          className="h-20 w-full rounded-[2rem] bg-slate-100 px-5 text-center font-[family-name:var(--font-manrope)] text-5xl font-extrabold tracking-[-0.06em] text-slate-950 outline-none ring-0 placeholder:text-slate-300 focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-600">
            Client or vendor
          </span>
          <input
            name="name"
            type="text"
            required
            placeholder="Acme Studio"
            className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Concept</span>
          <input
            name="concept"
            type="text"
            required
            placeholder="Retainer, rent, supplies..."
            className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
          />
        </label>
      </div>

      {type === "pending" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">
              Total amount
            </span>
            <input
              name="total_amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="Defaults to amount"
              className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600">
              Current balance
            </span>
            <input
              name="current_balance"
              type="number"
              min="0"
              step="0.01"
              placeholder="Defaults to total"
              className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
            />
          </label>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-600">
            Open date
          </span>
          <input
            name="open_date"
            type="datetime-local"
            className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-600">Notes</span>
          <input
            name="notes"
            type="text"
            placeholder="Optional note"
            className="h-14 w-full rounded-[1.5rem] bg-slate-100 px-4 text-slate-950 outline-none focus:bg-white focus:shadow-[inset_0_0_0_1px_rgba(15,23,42,0.12)]"
          />
        </label>
      </div>

      {state.message ? (
        <div
          className={cn(
            "rounded-[1.5rem] px-4 py-3 text-sm",
            state.success
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700",
          )}
        >
          {state.message}
        </div>
      ) : null}

      <SubmitButton label="Save transaction" pendingLabel="Saving..." />
    </form>
  );
}
