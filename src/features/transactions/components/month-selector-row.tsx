"use client";

import { CalendarDays, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useFinanceStore } from "@/stores/finance-store";

const months = [
  { label: "Maggio 2024", value: "2024-05" },
  { label: "Aprile 2024", value: "2024-04" },
  { label: "Marzo 2024", value: "2024-03" },
];

export function MonthSelectorRow() {
  const selectedMonth = useFinanceStore((state) => state.selectedMonth);
  const setSelectedMonth = useFinanceStore((state) => state.setSelectedMonth);
  const currentIndex = Math.max(
    months.findIndex((month) => month.value === selectedMonth),
    0,
  );
  const selected = months[currentIndex];

  function cycleMonth() {
    const next = months[(currentIndex + 1) % months.length];
    setSelectedMonth(next.value);
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-3xl border bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-soft text-primary">
          <CalendarDays className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs text-muted-foreground">Periodo</p>
          <p className="text-sm font-semibold text-foreground">{selected.label}</p>
        </div>
      </div>
      <Button onClick={cycleMonth} size="sm" type="button" variant="secondary">
        Cambia
        <ChevronDown className="h-4 w-4" />
      </Button>
    </div>
  );
}
