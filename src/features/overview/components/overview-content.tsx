"use client";

import { Users, WalletCards } from "lucide-react";

import { SummaryCard } from "@/components/finance/summary-card";
import {
  SharedMonthlyTrendCard,
  SharedSpendingSummary,
} from "@/components/finance/shared";
import { CategoryInsightsCard } from "@/components/finance/categories/category-insights-card";
import { CategoryBreakdownCard } from "@/features/overview/components/category-breakdown-card";
import { IncomeExpenseCard } from "@/features/overview/components/income-expense-card";
import { SharedBalanceCard } from "@/features/overview/components/shared-balance-card";
import {
  calculateSharedTotal,
  calculatePersonalTotal,
} from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/formatters";
import { selectTransactionsByMonth } from "@/lib/finance/filters";
import {
  calculateSharedCategoryBreakdown,
  calculateSharedMonthlyTrend,
} from "@/lib/finance/shared";
import { useFinanceStore } from "@/stores/finance-store";

export function OverviewContent() {
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const monthlyTransactions = selectTransactionsByMonth(
    transactions,
    selectedMonth,
  );
  const personalTotal = calculatePersonalTotal(monthlyTransactions);
  const sharedTotal = calculateSharedTotal(monthlyTransactions);
  const sharedBreakdown = calculateSharedCategoryBreakdown(
    monthlyTransactions,
    categories,
  );
  const sharedTrend = calculateSharedMonthlyTrend(transactions);
  const total = personalTotal + sharedTotal || 1;

  return (
    <div className="space-y-4">
      <CategoryBreakdownCard
        transactions={monthlyTransactions}
        categories={categories}
      />
      <CategoryInsightsCard
        categories={categories}
        transactions={monthlyTransactions}
      />
      <IncomeExpenseCard transactions={monthlyTransactions} />
      <SharedBalanceCard transactions={monthlyTransactions} />
      <SharedSpendingSummary breakdown={sharedBreakdown} />
      <SharedMonthlyTrendCard trend={sharedTrend} />

      <div className="grid grid-cols-2 gap-3">
        <SummaryCard
          amount={formatCurrency(personalTotal)}
          helper={`${Math.round((personalTotal / total) * 100)}%`}
          icon={WalletCards}
          title="Personali"
          variant="personal"
        />
        <SummaryCard
          amount={formatCurrency(sharedTotal)}
          helper={`${Math.round((sharedTotal / total) * 100)}%`}
          icon={Users}
          title="Condivise"
          variant="shared"
        />
      </div>
    </div>
  );
}
