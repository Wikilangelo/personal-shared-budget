import { Card, CardContent } from "@/components/ui/card";

type SplitProgressCardProps = {
  personalAmount: string;
  sharedAmount: string;
  personalPercent: number;
  sharedPercent: number;
};

export function SplitProgressCard({
  personalAmount,
  sharedAmount,
  personalPercent,
  sharedPercent,
}: SplitProgressCardProps) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Personale vs Condivise
          </h2>
          <span className="text-xs text-muted-foreground">Maggio</span>
        </div>
        <ProgressRow
          amount={personalAmount}
          label="Personali"
          percent={personalPercent}
          tone="bg-personal"
        />
        <ProgressRow
          amount={sharedAmount}
          label="Condivise"
          percent={sharedPercent}
          tone="bg-shared"
        />
      </CardContent>
    </Card>
  );
}

function ProgressRow({
  amount,
  label,
  percent,
  tone,
}: {
  amount: string;
  label: string;
  percent: number;
  tone: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">{amount}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
        <span className="text-sm text-muted-foreground">{percent}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${tone}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
