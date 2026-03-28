import Link from "next/link";

import { TransactionFilters } from "@/lib/types";
import { cn, formatRelativeMonth } from "@/lib/utils";

type HistoryFiltersProps = {
  filters: TransactionFilters;
  months: string[];
};

const typeOptions: Array<{ label: string; value: TransactionFilters["type"] }> = [
  { label: "All", value: "all" },
  { label: "Income", value: "income" },
  { label: "Pending", value: "pending" },
  { label: "Expense", value: "expense" },
];

const statusOptions: Array<{ label: string; value: TransactionFilters["status"] }> = [
  { label: "All status", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Paid", value: "paid" },
];

function buildHref(filters: TransactionFilters) {
  const params = new URLSearchParams();
  params.set("type", filters.type);
  params.set("status", filters.status);
  params.set("month", filters.month);

  return `/history?${params.toString()}`;
}

export function HistoryFilters({ filters, months }: HistoryFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {typeOptions.map((option) => (
          <Link
            key={option.value}
            href={buildHref({ ...filters, type: option.value })}
            className={cn(
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition",
              filters.type === option.value
                ? "bg-slate-950 text-white"
                : "bg-white text-slate-600 shadow-[0_10px_24px_rgba(15,23,42,0.04)]",
            )}
          >
            {option.label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[1.5rem] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Status
          </p>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <Link
                key={option.value}
                href={buildHref({ ...filters, status: option.value })}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition",
                  filters.status === option.value
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-600",
                )}
              >
                {option.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Month
          </p>
          <div className="flex flex-wrap gap-2">
            {months.map((month) => (
              <Link
                key={month}
                href={buildHref({ ...filters, month })}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition",
                  filters.month === month
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-600",
                )}
              >
                {formatRelativeMonth(month)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
