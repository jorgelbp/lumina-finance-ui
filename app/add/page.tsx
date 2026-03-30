import { AddTransactionForm } from "@/components/add-transaction-form";
import { AppShell } from "@/components/app-shell";
import { SetupNotice } from "@/components/setup-notice";
import { TransactionType } from "@/lib/types";
import { hasSupabaseEnv } from "@/lib/supabase";

type AddPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parseInitialType(value: string | string[] | undefined): TransactionType {
  const resolved = Array.isArray(value) ? value[0] : value;
  return resolved === "expense" || resolved === "pending" ? resolved : "income";
}

export default async function AddPage({ searchParams }: AddPageProps) {
  const ready = hasSupabaseEnv();
  const params = await searchParams;
  const initialType = parseInitialType(params.type);

  return (
    <AppShell
      title="New movement"
      subtitle="Add income, expenses, or pending payments with large, fast mobile inputs."
    >
      {!ready ? (
        <SetupNotice message="Supabase is not configured yet, but the form is already wired and ready." />
      ) : null}
      <AddTransactionForm initialType={initialType} />
    </AppShell>
  );
}
