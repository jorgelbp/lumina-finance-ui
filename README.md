# Lumina Finance

Mobile-first personal finance web app built with Next.js App Router, Tailwind CSS, and Supabase.

## Features

- Add income
- Add expense
- Add pending payment
- Update pending balance
- Mark pending payments as paid
- Dashboard with current balance, total pending, monthly income, and monthly expenses
- Transaction history with filters
- Bottom navigation and phone-first layout

## Stack

- Next.js 15 App Router
- React 19
- Tailwind CSS 3
- Supabase JavaScript client
- Vercel-ready deployment

## Project structure

```text
ui
├─ app
│  ├─ add/page.tsx
│  ├─ history/page.tsx
│  ├─ pending/page.tsx
│  ├─ actions.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components
│  ├─ add-transaction-form.tsx
│  ├─ app-shell.tsx
│  ├─ bottom-nav.tsx
│  ├─ history-filters.tsx
│  ├─ pending-list.tsx
│  ├─ quick-action-card.tsx
│  ├─ setup-notice.tsx
│  ├─ submit-button.tsx
│  ├─ summary-card.tsx
│  └─ transaction-list.tsx
├─ lib
│  ├─ finance.ts
│  ├─ supabase.ts
│  ├─ types.ts
│  └─ utils.ts
├─ supabase
│  └─ schema.sql
├─ .env.example
├─ next.config.ts
├─ next-env.d.ts
├─ package.json
├─ postcss.config.mjs
├─ README.md
└─ tsconfig.json
```

## Environment variables

Create `ui/.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase setup

1. Create a new Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql`.
4. Copy the project URL and anon key into `ui/.env.local`.

This app is intentionally single-user and uses only the public anon key because that is what you requested. The included SQL policy allows full access to the `transactions` table, so keep the project private to you.

## Local development

```bash
cd ui
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment on Vercel

1. Push this `ui` folder to a Git repository.
2. Import the project into Vercel.
3. Set the root directory to `ui`.
4. Add these environment variables in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy.

## Notes about pending payments

- `amount` stores the entered amount.
- For pending transactions, `total_amount` is the full obligation.
- `current_balance` is the remaining unpaid balance.
- Monthly expenses and current balance include the paid portion of pending items.
