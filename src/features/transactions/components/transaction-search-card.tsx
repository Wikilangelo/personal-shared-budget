"use client";

import Link from "next/link";
import { SlidersHorizontal, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFinanceStore } from "@/stores/finance-store";
import type { TransactionFilters } from "@/types/domain";

const quickFilters: Array<{
  label: string;
  type: NonNullable<TransactionFilters["type"]>;
}> = [
  { label: "Tutte", type: "all" },
  { label: "Uscite", type: "expense" },
  { label: "Entrate", type: "income" },
];

const scopeFilters: Array<{
  label: string;
  scope: NonNullable<TransactionFilters["scope"]>;
}> = [
  { label: "Tutte", scope: "all" },
  { label: "Condivise", scope: "shared" },
  { label: "Personali", scope: "personal" },
];

export function TransactionSearchCard() {
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-11"
          onChange={(event) => setFilters({ search: event.target.value })}
          placeholder="Cerca transazioni..."
          value={filters.search ?? ""}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((item) => (
          <Button
            className="shrink-0 rounded-2xl shadow-none"
            key={item.label}
            onClick={() => setFilters({ type: item.type })}
            size="sm"
            type="button"
            variant={filters.type === item.type ? "default" : "secondary"}
          >
            {item.label}
          </Button>
        ))}
        <Button asChild className="shrink-0" size="sm" variant="secondary">
          <Link href="/filters">
            <SlidersHorizontal className="h-4 w-4" />
            Filtri
          </Link>
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {scopeFilters.map((item) => (
          <Button
            className="shrink-0 rounded-2xl shadow-none"
            key={item.label}
            onClick={() => setFilters({ scope: item.scope })}
            size="sm"
            type="button"
            variant={filters.scope === item.scope ? "default" : "secondary"}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
