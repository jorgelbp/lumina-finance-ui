import Link from "next/link";
import { ArrowDownCircle, ArrowUpCircle, Clock3, Wallet } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { QuickActionCard } from "@/components/quick-action-card";
import { SetupNotice } from "@/components/setup-notice";
import { SummaryCard } from "@/components/summary-card";
import { TransactionList } from "@/components/transaction-list";
import { getFinanceData } from "@/lib/finance";
import { formatCurrency } from "@/lib/utils";

export default async function HomePage() {
  const { metrics, transactions, error } = await getFinanceData();

  return (
    <AppShell
      title={formatCurrency(metrics.currentBalance)}
      subtitle="Editorial clarity for income, expenses, and what is still pending."
      accent="dark"
    >
      {error ? <SetupNotice message={error} /> : null}

      <section className="grid grid-cols-2 gap-3">
        <SummaryCard
          label="Current balance"
          value={metrics.currentBalance}
          tone="neutral"
          icon={<Wallet className="h-5 w-5" />}
        />
        <SummaryCard
          label="Total pending"
          value={metrics.totalPending}
          tone="neutral"
          icon={<Clock3 className="h-5 w-5" />}
        />
        <SummaryCard
          label="Monthly income"
          value={metrics.monthlyIncome}
          tone="income"
          icon={<ArrowDownCircle className="h-5 w-5" />}
        />
        <SummaryCard
          label="Monthly expenses"
          value={metrics.monthlyExpenses}
          tone="expense"
          icon={<ArrowUpCircle className="h-5 w-5" />}
        />
      </section>

      <section className="space-y-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            Quick actions
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-[-0.05em] text-slate-950">
            Move money fast
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <QuickActionCard
            href="/add?type=income"
            label="Add income"
            caption="Log cash in"
            tone="income"
            icon={<ArrowDownCircle className="h-6 w-6" />}
          />
          <QuickActionCard
            href="/add?type=expense"
            label="Add expense"
            caption="Record spend"
            tone="expense"
            icon={<ArrowUpCircle className="h-6 w-6" />}
          />
          <QuickActionCard
            href="/pending"
            label="Pending flow"
            caption="Update balances"
            tone="pending"
            icon={<Clock3 className="h-6 w-6" />}
          />
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Recent movements
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-[-0.05em] text-slate-950">
              Latest activity
            </h2>
          </div>
          <Link href="/history" className="text-sm font-semibold text-slate-600">
            View all
          </Link>
        </div>
        <TransactionList
          transactions={transactions.slice(0, 6)}
          emptyMessage="Your latest income, expenses, and pending changes will show here."
        />
      </section>
    </AppShell>
  );
}
