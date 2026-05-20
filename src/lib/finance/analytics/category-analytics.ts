import { calculateCategoryBreakdown } from "@/lib/finance/calculations";
import { calculateSharedCategoryBreakdown } from "@/lib/finance/shared";
import type { Category, Transaction } from "@/types/domain";

export type CategoryInsight = {
  topCategoryName: string;
  topCategoryPercent: number;
  totalCategoriesWithSpend: number;
  sharedTopCategoryName: string;
};

export function calculateCategoryInsights(
  transactions: Transaction[],
  categories: Category[],
): CategoryInsight {
  const breakdown = calculateCategoryBreakdown(transactions, categories);
  const sharedBreakdown = calculateSharedCategoryBreakdown(
    transactions,
    categories,
  );

  return {
    sharedTopCategoryName: sharedBreakdown[0]?.categoryName ?? "Nessuna",
    topCategoryName: breakdown[0]?.categoryName ?? "Nessuna",
    topCategoryPercent: breakdown[0]?.percent ?? 0,
    totalCategoriesWithSpend: breakdown.length,
  };
}
