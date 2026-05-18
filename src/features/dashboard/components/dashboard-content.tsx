"use client";

import { ArrowDownRight, ArrowUpRight, Users, WalletCards } from "lucide-react";

import { SummaryCard } from "@/components/finance/summary-card";
import { TransactionList } from "@/components/finance/transaction-list";
import { DashboardOverviewCard } from "@/features/dashboard/components/dashboard-overview-card";
import { QuickActionCard } from "@/features/dashboard/components/quick-action-card";
import { SplitProgressCard } from "@/features/dashboard/components/split-progress-card";
import {
  createTransactionGroups,
  formatDashboardAmount,
} from "@/features/finance/adapters";
import {
  calculateDashboardStats,
} from "@/lib/finance/calculations";
import { selectRecentTransactions } from "@/lib/finance/filters";
import { useFinanceStore } from "@/stores/finance-store";

export function DashboardContent() {
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const stats = calculateDashboardStats(transactions);
  const recent = selectRecentTransactions(transactions, 3);
  const splitTotal = stats.personalTotal + stats.sharedTotal || 1;
  const personalPercent = Math.round((stats.personalTotal / splitTotal) * 100);
  const sharedPercent = 100 - personalPercent;

  return (
    <div className="space-y-5">
      <DashboardOverviewCard
        amount={formatDashboardAmount(stats.totalExpenses)}
        helper="Rispetto ad Aprile"
        title="Spese totali"
        trend={`${stats.previousMonthExpenseChangePercent}%`}
      />

      <div className="grid grid-cols-2 gap-3">
        <SummaryCard
          amount={formatDashboardAmount(stats.personalTotal)}
          icon={WalletCards}
          title="Personali"
          variant="personal"
        />
        <SummaryCard
          amount={formatDashboardAmount(stats.sharedTotal)}
          icon={Users}
          title="Condivise"
          variant="shared"
        />
        <SummaryCard
          amount={formatDashboardAmount(stats.totalIncome)}
          icon={ArrowUpRight}
          title="Entrate"
          variant="income"
        />
        <SummaryCard
          amount={formatDashboardAmount(stats.totalExpenses)}
          icon={ArrowDownRight}
          title="Uscite"
          variant="expense"
        />
      </div>

      <QuickActionCard />
      <SplitProgressCard
        personalAmount={formatDashboardAmount(stats.personalTotal)}
        personalPercent={personalPercent}
        sharedAmount={formatDashboardAmount(stats.sharedTotal)}
        sharedPercent={sharedPercent}
      />

      <TransactionList
        groups={[
          {
            label: "Ultime transazioni",
            items: createTransactionGroups(recent, categories).flatMap(
              (group) => group.items,
            ),
          },
        ]}
      />
    </div>
  );
}
