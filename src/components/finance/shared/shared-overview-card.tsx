import { TrendingUp, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/finance/formatters";
import type { SharedMonthlyOverview } from "@/lib/finance/shared";

type SharedOverviewCardProps = {
  overview: SharedMonthlyOverview;
};

export function SharedOverviewCard({ overview }: SharedOverviewCardProps) {
  const topCategory = overview.topCategory?.categoryName ?? "Ancora nessuna";

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Questo mese insieme
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Spese condivise registrate.
            </p>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-shared-soft text-shared">
            <Users className="h-5 w-5" />
          </span>
        </div>

        <div>
          <p className="text-3xl font-bold text-foreground">
            {formatCurrency(overview.totalShared)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {overview.transactionCount} movimenti condivisi
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <MiniMetric label="Pagate da te" value={formatCurrency(overview.paidByMe)} />
          <MiniMetric
            label="Pagate dal partner"
            value={formatCurrency(overview.paidByPartner)}
          />
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-xs text-muted-foreground">
          <TrendingUp className="h-4 w-4 text-shared" />
          Categoria piu presente:{" "}
          <span className="font-semibold text-foreground">{topCategory}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
