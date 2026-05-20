# Deployment Guide

## Target

The recommended deployment target is Vercel.

## Production Environment

Set these variables in the deployment environment:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

The app intentionally does not require or expose service role keys.

## Preflight

Run locally before deploying:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

In this local Codex environment, Turbopack can require permission to bind a local port during CSS processing. On normal developer machines and Vercel, this should not require manual intervention.

## Supabase

Confirm:

- schema from `supabase/schema.sql` has been applied
- RLS is enabled
- Auth providers are configured
- email confirmation setting matches the desired signup flow

## Post-deploy Smoke Test

1. Open the production URL.
2. Sign up or sign in.
3. Confirm default categories and wallet are created.
4. Add a transaction.
5. Edit the transaction.
6. Delete the transaction.
7. Check dashboard and overview update.
