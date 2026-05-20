# Personal Shared Budget - Database Design

This document defines the Supabase/Postgres database schema for the Personal Shared Budget app.

The database must support personal expense tracking, shared expense tracking, household/couple finance logic, fast dashboard calculations, and future analytics features without making the MVP heavier than needed.

## Supabase Environment

The app follows the current Supabase public API key naming convention:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Do not expose service role keys in the app.

## 1. Core Principles

### MVP-first

The MVP starts with only the minimum required tables:

- `profiles`
- `accounts`
- `categories`
- `transactions`

Everything else can be added later.

### User Ownership

Every core record belongs to a user. Each user can only access their own profile, accounts, categories, and transactions.

### Shared-ready Architecture

Even though the first MVP is single-user, the database already supports:

- `scope = personal | shared`
- `paid_by = me | partner`

This allows the app to calculate basic shared expense balances before full multi-user collaboration exists.

## 2. Enums

```sql
create type transaction_type as enum ('income', 'expense');
create type transaction_scope as enum ('personal', 'shared');
create type paid_by_type as enum ('me', 'partner');
create type account_type as enum ('cash', 'bank', 'card', 'wallet', 'other');
create type category_type as enum ('income', 'expense', 'both');
```

## 3. MVP Tables

### profiles

Supabase Auth manages users inside `auth.users`. This table extends the authenticated user with app-specific information.

```sql
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  currency text not null default 'EUR',
  shared_mode_enabled boolean not null default true,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### accounts

Represents user wallets, cash, cards, or bank accounts.

```sql
create table accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  type account_type not null default 'wallet',
  balance numeric(12,2) not null default 0,
  currency text not null default 'EUR',
  is_default boolean not null default false,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### categories

User-defined or default categories.

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  icon text not null,
  color text not null,
  type category_type not null default 'expense',
  is_default boolean not null default false,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

### transactions

Core table of the app.

```sql
create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  account_id uuid references accounts(id) on delete set null,
  category_id uuid references categories(id) on delete set null,
  title text not null,
  amount numeric(12,2) not null check (amount > 0),
  type transaction_type not null,
  scope transaction_scope not null default 'personal',
  paid_by paid_by_type not null default 'me',
  note text,
  transaction_date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Notes:

- `amount` is always positive.
- `type` determines whether the movement is income or expense.
- `scope` determines whether it is personal or shared.
- `paid_by` supports basic couple/household logic.

## 4. Shared Expense MVP Logic

For the MVP, shared logic is calculated from:

- `scope = shared`
- `paid_by = me | partner`
- `type = expense`

All shared expenses are split 50/50.

```text
total_shared = me_paid + partner_paid
each_share = total_shared / 2

if me_paid > each_share:
  partner_owes_me = me_paid - each_share

if partner_paid > each_share:
  i_owe_partner = partner_paid - each_share
```

## 5. Indexes

```sql
create index transactions_user_id_idx on transactions(user_id);
create index transactions_user_date_idx on transactions(user_id, transaction_date desc);
create index transactions_user_scope_idx on transactions(user_id, scope);
create index transactions_user_type_idx on transactions(user_id, type);
create index transactions_category_idx on transactions(category_id);
create index accounts_user_id_idx on accounts(user_id);
create index categories_user_id_idx on categories(user_id);
```

## 6. Updated At Trigger

Use one generic `updated_at` trigger.

```sql
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;
```

Apply it to all MVP tables.

## 7. Row Level Security

RLS must be enabled on all MVP tables. Policies keep access limited to records owned by `auth.uid()`.

Rules:

- users can read their own profile
- users can insert/update their own profile
- users can read/insert/update/delete their own accounts
- users can read/insert/update/delete their own categories
- users can read/insert/update/delete their own transactions

## 8. Default User Setup

After signup, the app creates:

- profile
- default account
- default categories

Default account:

- Name: Wallet
- Type: wallet
- Currency: EUR
- Balance: 0
- Default: true

Default expense categories:

- Supermercato
- Ristoranti
- Casa
- Trasporti
- Salute
- Tempo libero
- Abbonamenti
- Altro

Default income categories:

- Stipendio
- Bonus
- Rimborso
- Altro

## 9. Future Tables

These are intentionally out of scope for Phase 06:

- `shared_spaces`
- `shared_space_members`
- `transaction_participants`
- `budgets`
- `recurring_transactions`
- `attachments`
- `ai_insights`

They should be introduced only when the product needs them.
