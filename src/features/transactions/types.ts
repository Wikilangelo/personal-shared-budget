import type { TransactionItemData } from "@/components/finance/types";

export type TransactionGroupData = {
  label: string;
  items: TransactionItemData[];
};
