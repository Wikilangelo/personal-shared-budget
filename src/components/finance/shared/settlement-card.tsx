import { HandCoins } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/finance/formatters";
import type { SharedBalanceSummary } from "@/types/domain";

type SettlementCardProps = {
  settlement: SharedBalanceSummary;
  compact?: boolean;
};

export function SettlementCard({
  compact = false,
  settlement,
}: SettlementCardProps) {
  const copy = getSettlementCopy(settlement);

  return (
    <Card className={compact ? "shadow-none" : undefined}>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-shared-soft text-shared">
            <HandCoins className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              Saldo condiviso
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Split 50/50 sulle spese condivise.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-lg font-semibold text-foreground">{copy.title}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {copy.helper}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <span>Tu: {formatCurrency(settlement.paidByMe)}</span>
            <span>Partner: {formatCurrency(settlement.paidByPartner)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function getSettlementCopy(settlement: SharedBalanceSummary) {
  if (settlement.totalShared === 0) {
    return {
      helper: "Aggiungi una spesa condivisa per vedere lo split.",
      title: "Nessuna spesa condivisa",
    };
  }

  if (settlement.settlementDirection === "partner_owes_me") {
    return {
      helper: `Quota di ciascuno: ${formatCurrency(settlement.eachShare)}.`,
      title: `Hai anticipato ${formatCurrency(settlement.amountToSettle)}`,
    };
  }

  if (settlement.settlementDirection === "i_owe_partner") {
    return {
      helper: `Quota di ciascuno: ${formatCurrency(settlement.eachShare)}.`,
      title: `Devi restituire ${formatCurrency(settlement.amountToSettle)}`,
    };
  }

  return {
    helper: `Quota di ciascuno: ${formatCurrency(settlement.eachShare)}.`,
    title: "Siete in pari",
  };
}
