import {
  calculateCategoryBreakdown,
  calculateDashboardStats,
  calculateSharedBalance,
} from "@/lib/finance/calculations";
import type { Category, MonthlyOverview, Transaction } from "@/types/domain";

export function buildMonthlyOverview(
  month: string,
  transactions: Transaction[],
  categories: Category[],
): MonthlyOverview {
  const monthlyTransactions = transactions.filter((transaction) =>
    transaction.transactionDate.startsWith(month),
  );

  return {
    categoryBreakdown: calculateCategoryBreakdown(
      monthlyTransactions,
      categories,
    ),
    month,
    sharedBalance: calculateSharedBalance(monthlyTransactions),
    stats: calculateDashboardStats(monthlyTransactions),
  };
}
