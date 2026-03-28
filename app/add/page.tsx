import { AddTransactionForm } from "@/components/add-transaction-form";
import { AppShell } from "@/components/app-shell";
import { SetupNotice } from "@/components/setup-notice";
import { hasSupabaseEnv } from "@/lib/supabase";

export default function AddPage() {
  const ready = hasSupabaseEnv();

  return (
    <AppShell
      title="New movement"
      subtitle="Add income, expenses, or pending payments with large, fast mobile inputs."
    >
      {!ready ? (
        <SetupNotice message="Supabase is not configured yet, but the form is already wired and ready." />
      ) : null}
      <AddTransactionForm />
    </AppShell>
  );
}
