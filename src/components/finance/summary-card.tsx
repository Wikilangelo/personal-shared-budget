import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { FinanceVariant } from "@/components/finance/types";
import { cn } from "@/lib/utils";

type SummaryCardProps = {
  title: string;
  amount: string;
  icon: LucideIcon;
  variant: FinanceVariant;
  trend?: string;
  helper?: string;
  className?: string;
};

const variantClasses: Record<FinanceVariant, string> = {
  income: "bg-primary-soft text-primary",
  expense: "bg-danger-soft text-danger",
  balance: "bg-slate-100 text-slate-600",
  shared: "bg-shared-soft text-shared",
  personal: "bg-personal-soft text-personal",
};

export function SummaryCard({
  title,
  amount,
  icon: Icon,
  variant,
  trend,
  helper,
  className,
}: SummaryCardProps) {
  return (
    <Card className={cn("shadow-none", className)}>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "grid h-10 w-10 place-items-center rounded-2xl",
              variantClasses[variant],
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
          {trend ? (
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary">
              {trend}
            </span>
          ) : null}
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">{title}</p>
          <p className="mt-1 text-lg font-semibold text-foreground">{amount}</p>
          {helper ? (
            <p className="mt-1 text-xs text-muted-foreground">{helper}</p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
