"use client";

import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useFinanceStore } from "@/stores/finance-store";

export function FilterPanel() {
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const resetFilters = useFinanceStore((state) => state.resetFilters);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Cerca transazioni
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-11"
              onChange={(event) => setFilters({ search: event.target.value })}
              placeholder="Cerca transazioni..."
              value={filters.search ?? ""}
            />
          </div>
        </div>

        <FilterField label="Periodo" value="Maggio 2024" />

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">Tipo</label>
          <SegmentedControl
            className="grid-cols-3"
            onChange={(value) => setFilters({ type: value })}
            options={[
              { label: "Tutte", value: "all" },
              { label: "Entrate", value: "income" },
              { label: "Uscite", value: "expense" },
            ]}
            value={filters.type ?? "all"}
          />
        </div>

        <FilterField label="Categoria" value="Tutte le categorie" />
        <FilterField label="Pagato da" value="Tutti" />

        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Tipo di spesa
          </label>
          <SegmentedControl
            className="grid-cols-3"
            onChange={(value) => setFilters({ scope: value })}
            options={[
              { label: "Tutte", value: "all" },
              { label: "Personali", value: "personal" },
              { label: "Condivise", value: "shared" },
            ]}
            value={filters.scope ?? "all"}
          />
        </div>

        <Button className="w-full">Mostra risultati</Button>
        <Button
          className="w-full text-primary"
          onClick={resetFilters}
          type="button"
          variant="ghost"
        >
          Pulisci filtri
        </Button>
      </CardContent>
    </Card>
  );
}

function FilterField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <button
        className="flex h-12 w-full items-center rounded-2xl border bg-white px-4 text-left text-sm font-medium shadow-sm"
        type="button"
      >
        {value}
      </button>
    </div>
  );
}
