"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CirclePlus, Clock3, House, ReceiptText } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: House },
  { href: "/history", label: "History", icon: ReceiptText },
  { href: "/add", label: "Add", icon: CirclePlus },
  { href: "/pending", label: "Pending", icon: Clock3 },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-xl px-4 pb-4">
      <div className="rounded-[2rem] border border-white/40 bg-white/80 p-2 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
        <div className="grid grid-cols-4 gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-16 flex-col items-center justify-center rounded-[1.5rem] px-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition active:scale-[0.98]",
                  active
                    ? "bg-slate-950 text-white"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                <Icon className={cn("mb-1 h-5 w-5", active && "stroke-[2.4]")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
