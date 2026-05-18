"use client";

import { Users, WalletCards } from "lucide-react";

import { SummaryCard } from "@/components/finance/summary-card";
import { CategoryBreakdownCard } from "@/features/overview/components/category-breakdown-card";
import { IncomeExpenseCard } from "@/features/overview/components/income-expense-card";
import { SharedBalanceCard } from "@/features/overview/components/shared-balance-card";
import {
  calculateSharedTotal,
  calculatePersonalTotal,
} from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/formatters";
import { useFinanceStore } from "@/stores/finance-store";

export function OverviewContent() {
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const personalTotal = calculatePersonalTotal(transactions);
  const sharedTotal = calculateSharedTotal(transactions);
  const total = personalTotal + sharedTotal || 1;

  return (
    <div className="space-y-4">
      <CategoryBreakdownCard transactions={transactions} categories={categories} />
      <IncomeExpenseCard transactions={transactions} />
      <SharedBalanceCard />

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
