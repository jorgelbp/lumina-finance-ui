"use client";

import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { markPendingAsPaid } from "@/app/actions";
import { Transaction } from "@/lib/types";
import { formatCurrency, getPendingRemaining } from "@/lib/utils";

export function PendingCollectForm({ transaction }: { transaction: Transaction }) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [open, setOpen] = useState(false);
  const remaining = getPendingRemaining(transaction);

  return (
    <>
      <form
        ref={formRef}
        action={markPendingAsPaid}
        className="mt-3"
        onSubmit={(event) => {
          if (confirmed) {
            setConfirmed(false);
            return;
          }

          event.preventDefault();
          setOpen(true);
        }}
      >
        <input type="hidden" name="id" value={transaction.id} />
        <button
          type="submit"
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-100 px-4 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-800 transition hover:bg-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4" />
          Mark as collected
        </button>
      </form>

      {open ? (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/35 p-4 sm:items-center">
          <div className="w-full max-w-sm rounded-[2rem] bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.25)]">
            <div className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-800">
              Confirmacion
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-[-0.05em] text-slate-950">
              Estas haciendo un deposito
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Te han depositado {formatCurrency(remaining)} y este pendiente quedara en{" "}
              {formatCurrency(0)}. Es correcto?
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-h-12 rounded-full bg-slate-100 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 transition hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setConfirmed(true);
                  formRef.current?.requestSubmit();
                }}
                className="min-h-12 rounded-full bg-emerald-700 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-emerald-800"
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
