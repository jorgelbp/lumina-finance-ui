"use server";

import { revalidatePath } from "next/cache";

import { createSupabaseServerClient, hasSupabaseEnv } from "@/lib/supabase";
import { TransactionFormState, TransactionType } from "@/lib/types";
import { toNullableNumber, toNumber } from "@/lib/utils";

function revalidateFinanceViews() {
  revalidatePath("/");
  revalidatePath("/add");
  revalidatePath("/history");
  revalidatePath("/pending");
}

export async function createTransaction(
  _prevState: TransactionFormState,
  formData: FormData,
): Promise<TransactionFormState> {
  if (!hasSupabaseEnv()) {
    return {
      success: false,
      message: "Missing Supabase environment variables.",
    };
  }

  const type = String(formData.get("type") ?? "") as TransactionType;
  const name = String(formData.get("name") ?? "").trim();
  const concept = String(formData.get("concept") ?? "").trim();
  const amount = toNumber(formData.get("amount"));
  const totalAmount = toNullableNumber(formData.get("total_amount"));
  const currentBalance = toNullableNumber(formData.get("current_balance"));
  const openDate = String(formData.get("open_date") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;

  if (!["income", "expense", "pending"].includes(type)) {
    return {
      success: false,
      message: "Choose a valid transaction type.",
    };
  }

  if (!name || !concept || amount <= 0) {
    return {
      success: false,
      message: "Name, concept, and amount are required.",
    };
  }

  const payload =
    type === "pending"
      ? {
          type,
          name,
          concept,
          amount,
          total_amount: totalAmount ?? amount,
          current_balance: currentBalance ?? totalAmount ?? amount,
          open_date: openDate ?? new Date().toISOString(),
          last_payment_date: null,
          status: "pending" as const,
          notes,
        }
      : {
          type,
          name,
          concept,
          amount,
          total_amount: null,
          current_balance: null,
          open_date: openDate ?? null,
          last_payment_date: null,
          status: null,
          notes,
        };

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("transactions").insert(payload);

    if (error) throw error;

    revalidateFinanceViews();

    return {
      success: true,
      message:
        type === "pending"
          ? "Pending payment created."
          : `${type === "income" ? "Income" : "Expense"} saved.`,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to save transaction.",
    };
  }
}

export async function updatePendingBalance(formData: FormData) {
  if (!hasSupabaseEnv()) return;

  const id = String(formData.get("id") ?? "");
  const nextBalance = Math.max(toNumber(formData.get("current_balance")), 0);
  const lastPaymentDate =
    String(formData.get("last_payment_date") ?? "").trim() || new Date().toISOString();

  if (!id) return;

  const supabase = createSupabaseServerClient();
  const { data: existing, error: existingError } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", id)
    .eq("type", "pending")
    .maybeSingle();

  if (existingError || !existing) return;

  const previousBalance = Math.max(
    Number(existing.current_balance ?? existing.total_amount ?? existing.amount ?? 0),
    0,
  );
  const currentTotal = Math.max(
    Number(existing.total_amount ?? existing.amount ?? previousBalance),
    0,
  );

  if (nextBalance < previousBalance) {
    const collectedAmount = previousBalance - nextBalance;

    await supabase.from("transactions").insert({
      type: "income",
      name: existing.name,
      concept: `Pending collection: ${existing.concept}`,
      amount: collectedAmount,
      total_amount: null,
      current_balance: null,
      open_date: lastPaymentDate,
      last_payment_date: null,
      status: null,
      notes: existing.notes,
    });
  }

  const nextTotal = nextBalance > currentTotal ? nextBalance : currentTotal;
  const status = nextBalance <= 0 ? "paid" : "pending";

  await supabase
    .from("transactions")
    .update({
      current_balance: nextBalance,
      total_amount: nextTotal,
      last_payment_date: lastPaymentDate,
      status,
    })
    .eq("id", id);

  revalidateFinanceViews();
}

export async function markPendingAsPaid(formData: FormData) {
  if (!hasSupabaseEnv()) return;

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = createSupabaseServerClient();
  const { data: existing, error: existingError } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", id)
    .eq("type", "pending")
    .maybeSingle();

  if (existingError || !existing) return;

  const remaining = Math.max(
    Number(existing.current_balance ?? existing.total_amount ?? existing.amount ?? 0),
    0,
  );
  const paymentDate = new Date().toISOString();

  if (remaining > 0) {
    await supabase.from("transactions").insert({
      type: "income",
      name: existing.name,
      concept: `Pending collection completed: ${existing.concept}`,
      amount: remaining,
      total_amount: null,
      current_balance: null,
      open_date: paymentDate,
      last_payment_date: null,
      status: null,
      notes: existing.notes,
    });
  }

  await supabase
    .from("transactions")
    .update({
      current_balance: 0,
      status: "paid",
      last_payment_date: paymentDate,
    })
    .eq("id", id);

  revalidateFinanceViews();
}

export async function deleteTransaction(formData: FormData) {
  if (!hasSupabaseEnv()) return;

  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = createSupabaseServerClient();
  await supabase.from("transactions").delete().eq("id", id);

  revalidateFinanceViews();
}
