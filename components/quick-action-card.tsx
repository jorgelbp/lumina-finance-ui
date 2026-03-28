import Link from "next/link";
import { ReactNode } from "react";

type QuickActionCardProps = {
  href: string;
  label: string;
  caption: string;
  icon: ReactNode;
  tone: "income" | "expense" | "pending";
};

export function QuickActionCard({
  href,
  label,
  caption,
  icon,
  tone,
}: QuickActionCardProps) {
  const toneClasses = {
    income: "bg-emerald-100 text-emerald-700",
    expense: "bg-rose-100 text-rose-700",
    pending: "bg-slate-100 text-slate-700",
  }[tone];

  return (
    <Link
      href={href}
      className="flex min-h-36 flex-col justify-between rounded-[2rem] bg-white p-5 shadow-[0_16px_32px_rgba(15,23,42,0.04)] transition active:scale-[0.98]"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${toneClasses}`}>
        {icon}
      </div>
      <div>
        <p className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-[-0.04em] text-slate-950">
          {label}
        </p>
        <p className="mt-1 text-sm text-slate-500">{caption}</p>
      </div>
    </Link>
  );
}
