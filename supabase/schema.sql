create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'transaction_type') then
    create type transaction_type as enum ('income', 'expense');
  end if;
  if not exists (select 1 from pg_type where typname = 'transaction_scope') then
    create type transaction_scope as enum ('personal', 'shared');
  end if;
  if not exists (select 1 from pg_type where typname = 'paid_by_type') then
    create type paid_by_type as enum ('me', 'partner');
  end if;
  if not exists (select 1 from pg_type where typname = 'account_type') then
    create type account_type as enum ('cash', 'bank', 'card', 'wallet', 'other');
  end if;
  if not exists (select 1 from pg_type where typname = 'category_type') then
    create type category_type as enum ('income', 'expense', 'both');
  end if;
end $$;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  currency text not null default 'EUR',
  shared_mode_enabled boolean not null default true,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists accounts (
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

create table if not exists categories (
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

create table if not exists transactions (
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

create index if not exists transactions_user_id_idx on transactions(user_id);
create index if not exists transactions_user_date_idx on transactions(user_id, transaction_date desc);
create index if not exists transactions_user_scope_idx on transactions(user_id, scope);
create index if not exists transactions_user_type_idx on transactions(user_id, type);
create index if not exists transactions_category_idx on transactions(category_id);
create index if not exists accounts_user_id_idx on accounts(user_id);
create index if not exists categories_user_id_idx on categories(user_id);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_profiles_updated_at on profiles;
create trigger set_profiles_updated_at
before update on profiles
for each row execute function set_updated_at();

drop trigger if exists set_accounts_updated_at on accounts;
create trigger set_accounts_updated_at
before update on accounts
for each row execute function set_updated_at();

drop trigger if exists set_categories_updated_at on categories;
create trigger set_categories_updated_at
before update on categories
for each row execute function set_updated_at();

drop trigger if exists set_transactions_updated_at on transactions;
create trigger set_transactions_updated_at
before update on transactions
for each row execute function set_updated_at();

alter table profiles enable row level security;
alter table accounts enable row level security;
alter table categories enable row level security;
alter table transactions enable row level security;

drop policy if exists "Users can read own profile" on profiles;
create policy "Users can read own profile"
on profiles for select
using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on profiles;
create policy "Users can insert own profile"
on profiles for insert
with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on profiles;
create policy "Users can update own profile"
on profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can read own accounts" on accounts;
create policy "Users can read own accounts"
on accounts for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own accounts" on accounts;
create policy "Users can insert own accounts"
on accounts for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own accounts" on accounts;
create policy "Users can update own accounts"
on accounts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own accounts" on accounts;
create policy "Users can delete own accounts"
on accounts for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own categories" on categories;
create policy "Users can read own categories"
on categories for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own categories" on categories;
create policy "Users can insert own categories"
on categories for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own categories" on categories;
create policy "Users can update own categories"
on categories for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own categories" on categories;
create policy "Users can delete own categories"
on categories for delete
using (auth.uid() = user_id);

drop policy if exists "Users can read own transactions" on transactions;
create policy "Users can read own transactions"
on transactions for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own transactions" on transactions;
create policy "Users can insert own transactions"
on transactions for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own transactions" on transactions;
create policy "Users can update own transactions"
on transactions for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own transactions" on transactions;
create policy "Users can delete own transactions"
on transactions for delete
using (auth.uid() = user_id);
