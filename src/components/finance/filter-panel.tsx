"use client";

import { ActiveFiltersBar, FilterSheet } from "@/components/finance/filters";
import { useFinanceStore } from "@/stores/finance-store";
import type { TransactionFilters } from "@/types/domain";

const allValueKeys: Array<keyof TransactionFilters> = [
  "accountId",
  "categoryId",
  "paidBy",
  "scope",
  "type",
];

export function FilterPanel() {
  const accounts = useFinanceStore((state) => state.accounts);
  const categories = useFinanceStore((state) => state.categories);
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const resetFilters = useFinanceStore((state) => state.resetFilters);

  function clearFilter(key: keyof TransactionFilters) {
    setFilters({
      [key]: allValueKeys.includes(key) ? "all" : undefined,
    });
  }

  return (
    <div className="space-y-4">
      <ActiveFiltersBar
        accounts={accounts}
        categories={categories}
        filters={filters}
        onClear={clearFilter}
        onClearAll={resetFilters}
      />
      <FilterSheet
        accounts={accounts}
        categories={categories}
        filters={filters}
        onChange={setFilters}
        onReset={resetFilters}
      />
    </div>
  );
}
