import type { LucideIcon } from "lucide-react";

export type FinanceVariant =
  | "income"
  | "expense"
  | "balance"
  | "shared"
  | "personal";

export type TransactionType = "income" | "expense";
export type TransactionScope = "personal" | "shared";
export type PaidBy = "Tu" | "Partner";

export type CategoryTone =
  | "supermarket"
  | "restaurant"
  | "transport"
  | "house"
  | "salary"
  | "leisure"
  | "health"
  | "subscriptions"
  | "other";

export type CategoryMeta = {
  name: string;
  tone: CategoryTone;
  icon: LucideIcon;
};

export type TransactionItemData = {
  id?: string;
  title: string;
  amount: string;
  date: string;
  category: CategoryMeta;
  scope: TransactionScope;
  paidBy: PaidBy;
  type: TransactionType;
};
