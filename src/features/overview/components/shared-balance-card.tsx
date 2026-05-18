"use client";

import { HandCoins } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { calculateSharedBalance } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/formatters";
import { useFinanceStore } from "@/stores/finance-store";

export function SharedBalanceCard() {
  const transactions = useFinanceStore((state) => state.transactions);
  const sharedBalance = calculateSharedBalance(transactions);

  const message = {
    partner_owes_me: `Partner ti deve ${formatCurrency(
      sharedBalance.amountToSettle,
    )}`,
    i_owe_partner: `Devi al partner ${formatCurrency(
      sharedBalance.amountToSettle,
    )}`,
    settled: "Le spese condivise sono in pari",
  }[sharedBalance.settlementDirection];

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-shared-soft text-shared">
            <HandCoins className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Saldo condiviso
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Split 50/50 sulle spese condivise.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-lg font-semibold text-foreground">{message}</p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <span>Tu: {formatCurrency(sharedBalance.paidByMe)}</span>
            <span>Partner: {formatCurrency(sharedBalance.paidByPartner)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
