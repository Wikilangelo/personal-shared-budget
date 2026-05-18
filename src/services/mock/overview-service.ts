import { mockCategories } from "@/features/mock-data/mock-categories";
import { mockTransactions } from "@/features/mock-data/mock-transactions";
import {
  calculateCategoryBreakdown,
  calculateDashboardStats,
  calculateSharedBalance,
} from "@/lib/finance/calculations";

export async function getDashboardStats() {
  return Promise.resolve(calculateDashboardStats(mockTransactions));
}

export async function getMonthlyOverview(month = "2024-05") {
  const monthlyTransactions = mockTransactions.filter((transaction) =>
    transaction.transactionDate.startsWith(month),
  );

  return Promise.resolve({
    month,
    stats: calculateDashboardStats(monthlyTransactions),
    categoryBreakdown: calculateCategoryBreakdown(
      monthlyTransactions,
      mockCategories,
    ),
    sharedBalance: calculateSharedBalance(monthlyTransactions),
  });
}
