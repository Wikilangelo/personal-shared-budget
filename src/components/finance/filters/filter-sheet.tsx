"use client";

import type { ReactNode } from "react";
import { Search } from "lucide-react";

import { AmountRangeFilter } from "@/components/finance/filters/amount-range-filter";
import { DateRangeFilter } from "@/components/finance/filters/date-range-filter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import type {
  Account,
  Category,
  TransactionFilters,
} from "@/types/domain";

type FilterSheetProps = {
  accounts: Account[];
  categories: Category[];
  filters: TransactionFilters;
  onChange: (filters: Partial<TransactionFilters>) => void;
  onReset: () => void;
};

export function FilterSheet({
  accounts,
  categories,
  filters,
  onChange,
  onReset,
}: FilterSheetProps) {
  return (
    <Card>
      <CardContent className="space-y-5">
        <FilterSection label="Cerca transazioni">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-11"
              onChange={(event) => onChange({ search: event.target.value })}
              placeholder="Cerca titolo o categoria..."
              value={filters.search ?? ""}
            />
          </div>
        </FilterSection>

        <FilterSection label="Date">
          <DateRangeFilter
            dateFrom={filters.dateFrom}
            dateTo={filters.dateTo}
            onChange={onChange}
          />
        </FilterSection>

        <FilterSection label="Importo">
          <AmountRangeFilter
            maxAmount={filters.maxAmount}
            minAmount={filters.minAmount}
            onChange={onChange}
          />
        </FilterSection>

        <FilterSection label="Tipo">
          <SegmentedControl
            className="grid-cols-3"
            onChange={(value) => onChange({ type: value })}
            options={[
              { label: "Tutte", value: "all" },
              { label: "Entrate", value: "income" },
              { label: "Uscite", value: "expense" },
            ]}
            value={filters.type ?? "all"}
          />
        </FilterSection>

        <FilterSection label="Tipo di spesa">
          <SegmentedControl
            className="grid-cols-3"
            onChange={(value) => onChange({ scope: value })}
            options={[
              { label: "Tutte", value: "all" },
              { label: "Personali", value: "personal" },
              { label: "Condivise", value: "shared" },
            ]}
            value={filters.scope ?? "all"}
          />
        </FilterSection>

        <FilterSection label="Pagato da">
          <SegmentedControl
            className="grid-cols-3"
            onChange={(value) => onChange({ paidBy: value })}
            options={[
              { label: "Tutti", value: "all" },
              { label: "Tu", value: "me" },
              { label: "Partner", value: "partner" },
            ]}
            value={filters.paidBy ?? "all"}
          />
        </FilterSection>

        <FilterSection label="Categoria">
          <SelectButtonGrid
            items={[
              { label: "Tutte", value: "all" },
              ...categories.map((category) => ({
                label: category.name,
                value: category.id,
              })),
            ]}
            onChange={(categoryId) => onChange({ categoryId })}
            value={filters.categoryId ?? "all"}
          />
        </FilterSection>

        <FilterSection label="Account">
          <SelectButtonGrid
            items={[
              { label: "Tutti", value: "all" },
              ...accounts.map((account) => ({
                label: account.name,
                value: account.id,
              })),
            ]}
            onChange={(accountId) => onChange({ accountId })}
            value={filters.accountId ?? "all"}
          />
        </FilterSection>

        <Button className="w-full text-primary" onClick={onReset} variant="ghost">
          Pulisci filtri
        </Button>
      </CardContent>
    </Card>
  );
}

function FilterSection({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

function SelectButtonGrid({
  items,
  onChange,
  value,
}: {
  items: Array<{ label: string; value: string }>;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <button
          className={
            item.value === value
              ? "min-h-11 rounded-2xl border border-primary bg-primary-soft px-3 text-sm font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              : "min-h-11 rounded-2xl border bg-white px-3 text-sm font-medium text-muted-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          }
          key={item.value}
          onClick={() => onChange(item.value)}
          type="button"
        >
          <span className="block truncate">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
