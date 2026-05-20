import type { TransactionGroupData } from "@/features/transactions/types";
import {
  mapTransactionToItem,
  formatCurrency,
} from "@/lib/finance/formatters";
import type { Category, Transaction } from "@/types/domain";

export function createTransactionGroups(
  transactions: Transaction[],
  categories: Category[],
): TransactionGroupData[] {
  const todayStart = startOfToday();
  const weekStart = new Date(todayStart);
  weekStart.setDate(todayStart.getDate() - 7);
  const today = transactions.filter((transaction) => {
    const date = new Date(transaction.transactionDate);
    return date >= todayStart;
  });
  const week = transactions.filter((transaction) => {
    const date = new Date(transaction.transactionDate);
    return date >= weekStart && date < todayStart;
  });
  const earlier = transactions.filter(
    (transaction) => new Date(transaction.transactionDate) < weekStart,
  );

  return [
    {
      label: "Oggi",
      items: today.map((transaction) =>
        mapTransactionToItem(transaction, categories),
      ),
    },
    {
      label: "Questa settimana",
      items: week.map((transaction) =>
        mapTransactionToItem(transaction, categories),
      ),
    },
    {
      label: "Precedenti",
      items: earlier.map((transaction) =>
        mapTransactionToItem(transaction, categories),
      ),
    },
  ];
}

export function createMonthlyTransactionGroups(
  transactions: Transaction[],
  categories: Category[],
): TransactionGroupData[] {
  const formatter = new Intl.DateTimeFormat("it-IT", {
    month: "long",
    year: "numeric",
  });
  const groups = new Map<string, Transaction[]>();

  transactions.forEach((transaction) => {
    const date = new Date(transaction.transactionDate);
    const key = transaction.transactionDate.slice(0, 7);
    const label = capitalize(formatter.format(date));
    const groupKey = `${key}|${label}`;
    const current = groups.get(groupKey) ?? [];
    groups.set(groupKey, [...current, transaction]);
  });

  return Array.from(groups.entries()).map(([key, items]) => ({
    items: items.map((transaction) =>
      mapTransactionToItem(transaction, categories),
    ),
    label: key.split("|")[1],
  }));
}

export function formatDashboardAmount(amount: number) {
  return formatCurrency(amount);
}

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
