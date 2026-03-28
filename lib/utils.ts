import { Transaction } from "@/lib/types";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(value: string | null) {
  if (!value) return "No date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function formatRelativeMonth(value: string) {
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1, 1);

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function getCurrentMonth() {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");

  return `${now.getFullYear()}-${month}`;
}

export function toNumber(value: FormDataEntryValue | null) {
  if (!value) return 0;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function toNullableNumber(value: FormDataEntryValue | null) {
  if (!value) return null;
  const stringValue = String(value).trim();
  if (!stringValue) return null;

  const parsed = Number(stringValue);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getTransactionDisplayAmount(transaction: Transaction) {
  if (transaction.type === "pending") {
    const total = transaction.total_amount ?? transaction.amount;
    const remaining = transaction.current_balance ?? total;
    const paidSoFar = total - remaining;

    return transaction.status === "paid" ? total : Math.max(paidSoFar, 0);
  }

  return transaction.amount;
}

export function getTransactionTimestamp(transaction: Transaction) {
  return (
    transaction.last_payment_date ??
    transaction.open_date ??
    transaction.created_at
  );
}

export function getPendingRemaining(transaction: Transaction) {
  return transaction.current_balance ?? transaction.total_amount ?? transaction.amount;
}
