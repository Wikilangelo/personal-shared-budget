"use client";

import { ReceiptText } from "lucide-react";

import { ActiveFiltersBar } from "@/components/finance/filters";
import { TransactionList } from "@/components/finance/transaction-list";
import { Card, CardContent } from "@/components/ui/card";
import { createMonthlyTransactionGroups } from "@/features/finance/adapters";
import { MonthSelectorRow } from "@/features/transactions/components/month-selector-row";
import { TransactionSearchCard } from "@/features/transactions/components/transaction-search-card";
import {
  calculateFilteredExpenseTotal,
  selectFilteredTransactions,
} from "@/lib/finance/filters";
import { formatCurrency } from "@/lib/finance/formatters";
import { useFinanceStore } from "@/stores/finance-store";
import type { TransactionFilters } from "@/types/domain";

const allValueKeys: Array<keyof TransactionFilters> = [
  "accountId",
  "categoryId",
  "paidBy",
  "scope",
  "type",
];

export function TransactionsContent() {
  const transactions = useFinanceStore((state) => state.transactions);
  const accounts = useFinanceStore((state) => state.accounts);
  const categories = useFinanceStore((state) => state.categories);
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const resetFilters = useFinanceStore((state) => state.resetFilters);
  const filteredTransactions = selectFilteredTransactions(
    transactions,
    filters,
    categories,
  );
  const filteredTotal = calculateFilteredExpenseTotal(filteredTransactions);

  function clearFilter(key: keyof TransactionFilters) {
    setFilters({
      [key]: allValueKeys.includes(key) ? "all" : undefined,
    });
  }

  return (
    <div className="space-y-5">
      <TransactionSearchCard />
      <ActivitySummary
        count={filteredTransactions.length}
        total={formatCurrency(filteredTotal)}
      />
      <ActiveFiltersBar
        accounts={accounts}
        categories={categories}
        filters={filters}
        onClear={clearFilter}
        onClearAll={resetFilters}
      />
      <MonthSelectorRow />
      <TransactionList
        emptyDescription="Prova a rimuovere un filtro o ad ampliare il periodo."
        emptyTitle="Nessun risultato"
        groups={createMonthlyTransactionGroups(filteredTransactions, categories)}
      />
    </div>
  );
}

function ActivitySummary({ count, total }: { count: number; total: string }) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-soft text-primary">
          <ReceiptText className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">
            {count} movimenti
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Totale uscite filtrate: {total}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
