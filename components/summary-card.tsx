import { ReactNode } from "react";

import { cn, formatCurrency } from "@/lib/utils";

type SummaryCardProps = {
  label: string;
  value: number;
  tone?: "income" | "expense" | "neutral";
  icon: ReactNode;
};

export function SummaryCard({
  label,
  value,
  tone = "neutral",
  icon,
}: SummaryCardProps) {
  return (
    <article className="rounded-[2rem] bg-white p-5 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
      <div className="mb-8 flex items-center justify-between">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-2xl",
            tone === "income" && "bg-emerald-100 text-emerald-700",
            tone === "expense" && "bg-rose-100 text-rose-700",
            tone === "neutral" && "bg-slate-100 text-slate-700",
          )}
        >
          {icon}
        </div>
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            tone === "income" && "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]",
            tone === "expense" && "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.4)]",
            tone === "neutral" && "bg-slate-300",
          )}
        />
      </div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
        {label}
      </p>
      <p className="font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
        {formatCurrency(value)}
      </p>
    </article>
  );
}
