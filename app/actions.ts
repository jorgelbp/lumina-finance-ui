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
  const currentBalance = toNumber(formData.get("current_balance"));
  const lastPaymentDate =
    String(formData.get("last_payment_date") ?? "").trim() || new Date().toISOString();

  if (!id) return;

  const status = currentBalance <= 0 ? "paid" : "pending";

  const supabase = createSupabaseServerClient();
  await supabase
    .from("transactions")
    .update({
      current_balance: Math.max(currentBalance, 0),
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
  await supabase
    .from("transactions")
    .update({
      current_balance: 0,
      status: "paid",
      last_payment_date: new Date().toISOString(),
    })
    .eq("id", id);

  revalidateFinanceViews();
}
