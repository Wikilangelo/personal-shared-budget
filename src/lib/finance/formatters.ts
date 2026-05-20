import {
  Car,
  Dumbbell,
  HeartPulse,
  Home,
  MoreHorizontal,
  Repeat,
  ShoppingBasket,
  Utensils,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type {
  Category,
  PaidBy,
  Transaction,
  TransactionScope,
} from "@/types/domain";
import type {
  CategoryTone,
  TransactionItemData,
} from "@/components/finance/types";

const euroFormatter = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

const shortDateFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "short",
});

const iconMap: Record<string, LucideIcon> = {
  Car,
  Dumbbell,
  HeartPulse,
  Home,
  MoreHorizontal,
  Repeat,
  ShoppingBasket,
  Utensils,
  Wallet,
};

export function formatCurrency(amount: number) {
  return euroFormatter.format(amount).replace(/\s€$/, "").replace(/^/, "€ ");
}

export function formatSignedCurrency(amount: number, type: Transaction["type"]) {
  const prefix = type === "income" ? "+" : "-";
  return `${prefix} ${formatCurrency(amount)}`;
}

export function formatShortDate(date: string) {
  return shortDateFormatter
    .format(new Date(date))
    .replace(".", "")
    .replace(/^(\d+) (\w)/, (_, day: string, month: string) =>
      `${day} ${month.toUpperCase()}`,
    );
}

export function formatPaidBy(paidBy: PaidBy) {
  return paidBy === "me" ? "Tu" : "Partner";
}

export function formatScope(scope: TransactionScope) {
  return scope === "shared" ? "Condivisa" : "Personale";
}

export function getCategoryIcon(icon: string) {
  return iconMap[icon] ?? MoreHorizontal;
}

export function getCategoryTone(category: Category): CategoryTone {
  return category.color as CategoryTone;
}

export function mapTransactionToItem(
  transaction: Transaction,
  categories: Category[],
): TransactionItemData {
  const category = categories.find((item) => item.id === transaction.categoryId);
  const fallback: Category = categories[categories.length - 1] ?? {
    color: "other",
    createdAt: transaction.createdAt,
    icon: "MoreHorizontal",
    id: "archived_category",
    name: "Categoria archiviata",
    type: "both",
    updatedAt: transaction.updatedAt,
  };
  const resolvedCategory = category ?? fallback;

  return {
    id: transaction.id,
    title: transaction.title,
    amount: formatSignedCurrency(transaction.amount, transaction.type),
    date: formatShortDate(transaction.transactionDate),
    category: {
      name: resolvedCategory.name,
      tone: getCategoryTone(resolvedCategory),
      icon: getCategoryIcon(resolvedCategory.icon),
    },
    scope: transaction.scope,
    paidBy: formatPaidBy(transaction.paidBy),
    type: transaction.type,
  };
}
