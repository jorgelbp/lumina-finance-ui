"use client";

import { useRef, useState } from "react";

import { updatePendingBalance } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";
import { Transaction } from "@/lib/types";
import { formatCurrency, getPendingRemaining } from "@/lib/utils";

type PendingUpdateFormProps = {
  transaction: Transaction;
};

type ConfirmationTone = "income" | "warning" | "neutral";

type ConfirmationState = {
  title: string;
  message: string;
  tone: ConfirmationTone;
};

function getConfirmationState(
  previousBalance: number,
  nextBalance: number,
): ConfirmationState {
  if (nextBalance < previousBalance) {
    const deposit = previousBalance - nextBalance;

    return {
      title: "Estas haciendo un deposito",
      message: `Te han depositado ${formatCurrency(
        deposit,
      )}, ahora solo te deben ${formatCurrency(nextBalance)}. Es correcto?`,
      tone: "income",
    };
  }

  if (nextBalance > previousBalance) {
    return {
      title: "Estas agregando un monto",
      message: `Has aumentado la deuda de ${formatCurrency(
        previousBalance,
      )} a ${formatCurrency(nextBalance)}. Estas seguro?`,
      tone: "warning",
    };
  }

  return {
    title: "Estas confirmando el mismo monto",
    message: `La deuda se mantiene en ${formatCurrency(
      nextBalance,
    )}. Quieres guardar este cambio?`,
    tone: "neutral",
  };
}

export function PendingUpdateForm({ transaction }: PendingUpdateFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const previousBalance = getPendingRemaining(transaction);

  return (
    <>
      <form
        ref={formRef}
        action={updatePendingBalance}
        className="mt-5 space-y-3"
        onSubmit={(event) => {
          if (confirmed) {
            setConfirmed(false);
            return;
          }

          event.preventDefault();
          const nextBalance = Number(inputRef.current?.value ?? previousBalance);
          setConfirmation(
            getConfirmationState(previousBalance, Number.isFinite(nextBalance) ? nextBalance : previousBalance),
          );
        }}
      >
        <input type="hidden" name="id" value={transaction.id} />
        <div className="grid gap-3">
          <input
            ref={inputRef}
            type="number"
            name="current_balance"
            min="0"
            step="0.01"
            defaultValue={previousBalance}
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

      {confirmation ? (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/35 p-4 sm:items-center">
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.25)]">
            <div
              className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${
                confirmation.tone === "income"
                  ? "bg-emerald-100 text-emerald-800"
                  : confirmation.tone === "warning"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-slate-100 text-slate-700"
              }`}
            >
              Confirmacion
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-[-0.05em] text-slate-950">
              {confirmation.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{confirmation.message}</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="min-h-12 rounded-full bg-slate-100 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setConfirmed(true);
                  formRef.current?.requestSubmit();
                }}
                className={`min-h-12 rounded-full px-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition ${
                  confirmation.tone === "income"
                    ? "bg-emerald-700 hover:bg-emerald-800"
                    : confirmation.tone === "warning"
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-slate-950 hover:bg-slate-800"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
