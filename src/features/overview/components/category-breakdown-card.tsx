import { Card, CardContent } from "@/components/ui/card";
import { calculateCategoryBreakdown } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/formatters";
import type { Category, Transaction } from "@/types/domain";

type CategoryBreakdownCardProps = {
  transactions: Transaction[];
  categories: Category[];
};

const colorClassMap: Record<string, string> = {
  house: "bg-danger",
  restaurant: "bg-orange-400",
  supermarket: "bg-primary",
  transport: "bg-personal",
  subscriptions: "bg-shared",
  health: "bg-emerald-500",
  leisure: "bg-orange-400",
  other: "bg-slate-400",
};

export function CategoryBreakdownCard({
  transactions,
  categories,
}: CategoryBreakdownCardProps) {
  const breakdown = calculateCategoryBreakdown(transactions, categories);
  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <Card>
      <CardContent className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Spese per categoria
          </h2>
          <span className="text-xs text-muted-foreground">Maggio</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="grid h-32 w-32 shrink-0 place-items-center rounded-full border-[18px] border-primary border-r-shared border-t-danger">
            <div className="text-center">
              <p className="text-lg font-semibold">
                {formatCurrency(total)}
              </p>
              <p className="text-xs text-muted-foreground">Totale</p>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            {breakdown.slice(0, 4).map((item) => (
              <div className="flex items-center gap-2" key={item.categoryId}>
                <span
                  className={`h-2 w-2 rounded-full ${
                    colorClassMap[item.color] ?? "bg-slate-400"
                  }`}
                />
                <span className="min-w-16 text-muted-foreground">
                  {item.categoryName}
                </span>
                <span className="font-medium text-foreground">{item.percent}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
