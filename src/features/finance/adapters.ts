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
  const today = transactions.filter((transaction) =>
    transaction.transactionDate.startsWith("2024-05-24"),
  );
  const week = transactions.filter((transaction) => {
    const date = new Date(transaction.transactionDate);
    return date >= new Date("2024-05-20") && date < new Date("2024-05-24");
  });
  const earlier = transactions.filter(
    (transaction) => new Date(transaction.transactionDate) < new Date("2024-05-20"),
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

export function formatDashboardAmount(amount: number) {
  return formatCurrency(amount);
}
