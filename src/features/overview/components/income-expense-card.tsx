import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import {
  calculateExpenseTotal,
  calculateIncomeTotal,
} from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/formatters";
import type { Transaction } from "@/types/domain";

type IncomeExpenseCardProps = {
  transactions: Transaction[];
};

export function IncomeExpenseCard({ transactions }: IncomeExpenseCardProps) {
  const income = calculateIncomeTotal(transactions);
  const expenses = calculateExpenseTotal(transactions);
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-sm font-semibold text-foreground">
          Entrate vs Uscite
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <Metric
            icon={ArrowUpRight}
            label="Entrate"
            tone="bg-primary-soft text-primary"
            value={formatCurrency(income)}
          />
          <Metric
            icon={ArrowDownRight}
            label="Uscite"
            tone="bg-danger-soft text-danger"
            value={formatCurrency(expenses)}
          />
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Risparmio stimato</span>
            <span className="font-semibold text-foreground">
              {savingsRate}%
            </span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${Math.max(0, Math.min(savingsRate, 100))}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof ArrowUpRight;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-3">
      <span className={`grid h-9 w-9 place-items-center rounded-2xl ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <p className="mt-3 text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
