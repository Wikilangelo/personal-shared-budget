# Architecture Notes

## Principles

- Keep UI, services, state, and calculations separate.
- Keep finance calculations pure and testable.
- Keep Supabase access modular and replaceable.
- Preserve the mobile-first premium visual direction from `DESIGN.md`.

## Layers

### UI

Reusable primitives live in `src/components/ui`.

Finance-specific reusable components live in:

- `src/components/finance`
- `src/components/finance/filters`
- `src/components/finance/categories`
- `src/components/finance/shared`

Feature composition lives in `src/features`.

### State

`src/stores/finance-store.ts` owns app state and orchestrates CRUD calls through services.

It stores lightweight UI preferences such as selected month and filters, while core data is hydrated from Supabase.

### Services

Supabase services live in `src/services/supabase`.

They are typed, modular, and avoid UI concerns.

### Calculations

Pure finance logic lives in `src/lib/finance`.

Important modules:

- `calculations.ts`
- `filters.ts`
- `shared/settlement.ts`
- `analytics/category-analytics.ts`

These modules are covered by Vitest tests.

## Security

The app uses Supabase Auth and RLS.

Client code uses only:

```bash
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

Mutations validate ownership through Supabase RLS and app-level user checks where useful.

## Future Extension Points

Safe places for future work:

- AI insights: add service and UI under a new feature module.
- OCR receipts: add attachments table and file upload flow.
- Banking sync: add account connection service, never mix credentials into client state.
- Shared spaces: introduce `shared_spaces` and members tables from `DATABASE.md`.
- Realtime collaboration: add Supabase realtime subscriptions after shared spaces exist.
- Budgets: add budget tables and pure budget calculations.
- Recurring transactions: add scheduled transaction rules and generation service.
