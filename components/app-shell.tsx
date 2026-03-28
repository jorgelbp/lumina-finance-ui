import { PropsWithChildren } from "react";

import { BottomNav } from "@/components/bottom-nav";
import { cn } from "@/lib/utils";

type AppShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  accent?: "dark" | "light";
}>;

export function AppShell({
  title,
  subtitle,
  accent = "light",
  children,
}: AppShellProps) {
  return (
    <div className="mx-auto min-h-screen max-w-xl px-4 pb-28 pt-4">
      <header
        className={cn(
          "overflow-hidden rounded-[2rem] px-5 py-5 shadow-[0_18px_40px_rgba(15,23,42,0.04)]",
          accent === "dark"
            ? "bg-[linear-gradient(135deg,#09090b_0%,#131b2e_100%)] text-white"
            : "bg-white text-slate-950",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.28em]",
                accent === "dark" ? "text-slate-300" : "text-slate-500",
              )}
            >
              Lumina Finance
            </p>
            <h1 className="font-[family-name:var(--font-manrope)] text-[2rem] font-extrabold leading-none tracking-[-0.05em]">
              {title}
            </h1>
            <p
              className={cn(
                "max-w-xs text-sm leading-6",
                accent === "dark" ? "text-slate-300" : "text-slate-600",
              )}
            >
              {subtitle}
            </p>
          </div>
          <div
            className={cn(
              "mt-1 h-12 w-12 rounded-full",
              accent === "dark"
                ? "bg-emerald-400/15 shadow-[0_0_40px_rgba(108,248,187,0.18)]"
                : "bg-slate-100",
            )}
          />
        </div>
      </header>

      <main className="space-y-5 pt-5">{children}</main>
      <BottomNav />
    </div>
  );
}
