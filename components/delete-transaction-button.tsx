"use client";

import { Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";

type DeleteTransactionButtonProps = {
  label?: string;
};

export function DeleteTransactionButton({
  label = "Delete",
}: DeleteTransactionButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(event) => {
        if (!window.confirm("Delete this transaction permanently?")) {
          event.preventDefault();
        }
      }}
      className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-rose-50 px-4 text-sm font-semibold uppercase tracking-[0.18em] text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Trash2 className="h-4 w-4" />
      {pending ? "Deleting..." : label}
    </button>
  );
}
