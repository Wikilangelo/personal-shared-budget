import { Card, CardContent } from "@/components/ui/card";

type DashboardOverviewCardProps = {
  title: string;
  amount: string;
  helper: string;
  trend: string;
};

export function DashboardOverviewCard({
  title,
  amount,
  helper,
  trend,
}: DashboardOverviewCardProps) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
            {trend}
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-4xl font-bold text-foreground">{amount}</p>
            <p className="mt-2 text-xs text-muted-foreground">{helper}</p>
          </div>
          <div className="flex h-16 w-24 items-end gap-1">
            {[28, 34, 48, 38, 44, 68, 58, 72].map((height) => (
              <span
                className="w-full rounded-full bg-shared/70"
                key={height}
                style={{ height }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
