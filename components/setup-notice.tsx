export function SetupNotice({ message }: { message: string }) {
  return (
    <div className="rounded-[2rem] bg-amber-50 p-5 text-amber-900 shadow-[0_16px_32px_rgba(15,23,42,0.04)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-700">
        Setup required
      </p>
      <p className="mt-2 text-sm leading-6">{message}</p>
      <p className="mt-2 text-sm leading-6">
        Add `.env.local`, run the SQL in `supabase/schema.sql`, and reload the app.
      </p>
    </div>
  );
}
