import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/finance/formatters";
import type { SharedMonthlyTrendItem } from "@/lib/finance/shared";

type SharedMonthlyTrendCardProps = {
  trend: SharedMonthlyTrendItem[];
};

export function SharedMonthlyTrendCard({ trend }: SharedMonthlyTrendCardProps) {
  const maxAmount = Math.max(...trend.map((item) => item.totalShared), 1);

  return (
    <Card>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Andamento condiviso
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Totale e saldo degli ultimi mesi.
          </p>
        </div>
        <div className="flex h-28 items-end gap-3">
          {trend.map((item) => (
            <div className="flex flex-1 flex-col items-center gap-2" key={item.month}>
              <div className="flex h-20 w-full items-end justify-center rounded-2xl bg-slate-50 px-2 pb-2">
                <div
                  className="w-full rounded-full bg-shared"
                  style={{
                    height: `${Math.max(12, (item.totalShared / maxAmount) * 72)}px`,
                  }}
                />
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {trend.map((item) => (
            <div
              className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-xs"
              key={`${item.month}-detail`}
            >
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-muted-foreground">
                saldo {formatCurrency(item.settlementAmount)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
