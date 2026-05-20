# Setup Guide

## Requirements

- Node.js compatible with the installed Next.js version
- npm
- Supabase project

## Environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Use the Supabase project URL and publishable key from your Supabase project settings.

Do not add a service role key to this app.

## Database

Open the Supabase SQL editor and run:

```text
supabase/schema.sql
```

This creates:

- enums
- `profiles`
- `accounts`
- `categories`
- `transactions`
- indexes
- `updated_at` triggers
- RLS policies

## Local Development

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js.

If signup requires email confirmation, confirm the user in Supabase Auth or through the email link before signing in.
