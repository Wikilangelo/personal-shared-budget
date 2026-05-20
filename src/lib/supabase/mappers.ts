import type { Database } from "@/lib/supabase/database.types";
import type {
  Account,
  Category,
  CreateTransactionInput,
  CurrencyCode,
  Transaction,
  UpdateTransactionInput,
} from "@/types/domain";

type AccountRow = Database["public"]["Tables"]["accounts"]["Row"];
type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
type TransactionRow = Database["public"]["Tables"]["transactions"]["Row"];
type TransactionInsert = Database["public"]["Tables"]["transactions"]["Insert"];
type TransactionUpdate = Database["public"]["Tables"]["transactions"]["Update"];

export function mapAccount(row: AccountRow): Account {
  return {
    id: row.id,
    name: row.name,
    type: row.type,
    balance: Number(row.balance),
    currency: toCurrencyCode(row.currency),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    color: row.color,
    type: row.type,
    archivedAt: row.archived_at ?? undefined,
    createdAt: row.created_at,
    isDefault: row.is_default,
    updatedAt: row.updated_at,
  };
}

export function mapTransaction(row: TransactionRow): Transaction {
  return {
    id: row.id,
    title: row.title,
    amount: Number(row.amount),
    type: row.type,
    scope: row.scope,
    paidBy: row.paid_by,
    categoryId: row.category_id ?? "",
    accountId: row.account_id ?? "",
    note: row.note ?? undefined,
    transactionDate: dateToAppIso(row.transaction_date),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function toTransactionInsert(
  input: CreateTransactionInput,
  userId: string,
): TransactionInsert {
  return {
    account_id: input.accountId || null,
    amount: input.amount,
    category_id: input.categoryId || null,
    note: input.note ?? null,
    paid_by: input.paidBy,
    scope: input.scope,
    title: input.title,
    transaction_date: input.transactionDate.slice(0, 10),
    type: input.type,
    user_id: userId,
  };
}

export function toTransactionUpdate(
  input: UpdateTransactionInput,
): TransactionUpdate {
  return {
    account_id: input.accountId === undefined ? undefined : input.accountId || null,
    amount: input.amount,
    category_id:
      input.categoryId === undefined ? undefined : input.categoryId || null,
    note: input.note === undefined ? undefined : input.note ?? null,
    paid_by: input.paidBy,
    scope: input.scope,
    title: input.title,
    transaction_date: input.transactionDate?.slice(0, 10),
    type: input.type,
  };
}

function dateToAppIso(date: string) {
  return date.includes("T") ? date : `${date}T12:00:00.000Z`;
}

function toCurrencyCode(currency: string): CurrencyCode {
  if (currency === "USD" || currency === "GBP") {
    return currency;
  }

  return "EUR";
}
