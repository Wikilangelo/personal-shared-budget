import { Tag } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { calculateCategoryInsights } from "@/lib/finance/analytics";
import type { Category, Transaction } from "@/types/domain";

type CategoryInsightsCardProps = {
  categories: Category[];
  transactions: Transaction[];
};

export function CategoryInsightsCard({
  categories,
  transactions,
}: CategoryInsightsCardProps) {
  const insights = calculateCategoryInsights(transactions, categories);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-soft text-primary">
            <Tag className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Insight categorie
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Lettura veloce delle spese del mese.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Metric label="Top categoria" value={insights.topCategoryName} />
          <Metric label="Peso top" value={`${insights.topCategoryPercent}%`} />
          <Metric
            label="Categorie usate"
            value={String(insights.totalCategoriesWithSpend)}
          />
          <Metric label="Top condivisa" value={insights.sharedTopCategoryName} />
        </div>
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">
        {value}
      </p>
    </div>
  );
}
