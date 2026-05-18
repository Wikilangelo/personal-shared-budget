"use client";

import { TransactionList } from "@/components/finance/transaction-list";
import { createTransactionGroups } from "@/features/finance/adapters";
import { MonthSelectorRow } from "@/features/transactions/components/month-selector-row";
import { TransactionSearchCard } from "@/features/transactions/components/transaction-search-card";
import { selectFilteredTransactions } from "@/lib/finance/filters";
import { useFinanceStore } from "@/stores/finance-store";

export function TransactionsContent() {
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const filters = useFinanceStore((state) => state.filters);
  const filteredTransactions = selectFilteredTransactions(
    transactions,
    filters,
    categories,
  );

  return (
    <div className="space-y-5">
      <TransactionSearchCard />
      <MonthSelectorRow />
      <TransactionList
        groups={createTransactionGroups(filteredTransactions, categories)}
      />
    </div>
  );
}
