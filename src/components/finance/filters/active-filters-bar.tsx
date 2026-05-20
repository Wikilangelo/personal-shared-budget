"use client";

import { Button } from "@/components/ui/button";
import { FilterChip } from "@/components/finance/filters/filter-chip";
import { formatCurrency } from "@/lib/finance/formatters";
import type {
  Account,
  Category,
  TransactionFilters,
} from "@/types/domain";

type ActiveFiltersBarProps = {
  accounts?: Account[];
  categories?: Category[];
  filters: TransactionFilters;
  onClear: (key: keyof TransactionFilters) => void;
  onClearAll: () => void;
};

export function ActiveFiltersBar({
  accounts = [],
  categories = [],
  filters,
  onClear,
  onClearAll,
}: ActiveFiltersBarProps) {
  const chips = buildChips(filters, categories, accounts);

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-muted-foreground">
          Filtri attivi
        </p>
        <Button
          className="h-8 px-2 text-xs text-primary"
          onClick={onClearAll}
          type="button"
          variant="ghost"
        >
          Pulisci
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <FilterChip
            key={chip.key}
            label={chip.label}
            onClear={() => onClear(chip.key)}
          />
        ))}
      </div>
    </div>
  );
}

function buildChips(
  filters: TransactionFilters,
  categories: Category[],
  accounts: Account[],
) {
  const chips: Array<{ key: keyof TransactionFilters; label: string }> = [];

  if (filters.search) {
    chips.push({ key: "search", label: `Cerca: ${filters.search}` });
  }

  if (filters.dateFrom) {
    chips.push({ key: "dateFrom", label: `Da ${filters.dateFrom}` });
  }

  if (filters.dateTo) {
    chips.push({ key: "dateTo", label: `A ${filters.dateTo}` });
  }

  if (filters.type && filters.type !== "all") {
    chips.push({
      key: "type",
      label: filters.type === "income" ? "Entrate" : "Uscite",
    });
  }

  if (filters.scope && filters.scope !== "all") {
    chips.push({
      key: "scope",
      label: filters.scope === "shared" ? "Condivise" : "Personali",
    });
  }

  if (filters.paidBy && filters.paidBy !== "all") {
    chips.push({
      key: "paidBy",
      label: filters.paidBy === "me" ? "Pagate da te" : "Pagate dal partner",
    });
  }

  if (filters.categoryId && filters.categoryId !== "all") {
    chips.push({
      key: "categoryId",
      label:
        categories.find((category) => category.id === filters.categoryId)?.name ??
        "Categoria",
    });
  }

  if (filters.accountId && filters.accountId !== "all") {
    chips.push({
      key: "accountId",
      label:
        accounts.find((account) => account.id === filters.accountId)?.name ??
        "Account",
    });
  }

  if (filters.minAmount !== undefined) {
    chips.push({
      key: "minAmount",
      label: `Min ${formatCurrency(filters.minAmount)}`,
    });
  }

  if (filters.maxAmount !== undefined) {
    chips.push({
      key: "maxAmount",
      label: `Max ${formatCurrency(filters.maxAmount)}`,
    });
  }

  return chips;
}
