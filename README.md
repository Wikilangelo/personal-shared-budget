# Personal Shared Budget

Personal Shared Budget is a calm mobile-first finance app for tracking personal and shared household expenses.

It supports authenticated users, Supabase persistence, transaction CRUD, categories, filters, analytics, and simple 50/50 shared-expense settlement.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style primitives
- Framer Motion
- Zustand
- Supabase Auth
- Supabase Postgres + RLS
- Vitest for critical calculation tests

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local`:

```bash
cp .env.example .env.local
```

3. Fill the required variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

4. Apply the Supabase schema from `supabase/schema.sql` in the Supabase SQL editor.

5. Run the app:

```bash
npm run dev
```

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

## Architecture

- `src/app/`: Next.js routes, auth pages, app shell integration, error boundaries, manifest.
- `src/components/`: reusable UI, finance components, feedback, loading, filters, shared-expense UI.
- `src/features/`: feature-level screens and composition.
- `src/lib/finance/`: pure finance calculations, filters, analytics, shared settlement logic.
- `src/lib/supabase/`: typed Supabase clients, config, mappers, database types.
- `src/services/supabase/`: modular data/auth services.
- `src/stores/`: Zustand state and Supabase-backed CRUD orchestration.
- `supabase/schema.sql`: MVP database schema, indexes, triggers, and RLS policies.
- `tests/`: critical pure-logic tests.

## Supabase Notes

The app uses the current Supabase publishable key naming:

```bash
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

Never expose service role keys in the client app.

MVP tables:

- `profiles`
- `accounts`
- `categories`
- `transactions`

All core tables have Row Level Security enabled and policies scoped to `auth.uid()`.

## Deployment

Vercel is the preferred deployment target.

Required production environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Before deployment:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Future Roadmap

Documented future extension points, not implemented in this MVP:

- AI insights
- OCR receipt capture
- banking sync
- shared spaces and invitations
- realtime collaboration
- budgets
- recurring transactions
- attachments

See `ROADMAP.md`, `DATABASE.md`, and `docs/architecture.md` for more context.
