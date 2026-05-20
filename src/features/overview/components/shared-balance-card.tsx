"use client";

import { SettlementCard } from "@/components/finance/shared";
import { calculateSharedBalance } from "@/lib/finance/calculations";
import { useFinanceStore } from "@/stores/finance-store";
import type { Transaction } from "@/types/domain";

type SharedBalanceCardProps = {
  transactions?: Transaction[];
};

export function SharedBalanceCard({ transactions }: SharedBalanceCardProps) {
  const storeTransactions = useFinanceStore((state) => state.transactions);
  const sharedBalance = calculateSharedBalance(transactions ?? storeTransactions);

  return <SettlementCard settlement={sharedBalance} />;
}
