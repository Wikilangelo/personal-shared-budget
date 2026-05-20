"use client";

import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/finance/empty-state";
import { TransactionItem } from "@/components/finance/transaction-item";
import type { TransactionItemData } from "@/components/finance/types";
import { motion } from "framer-motion";
import { listContainer, listItem } from "@/lib/motion/presets";

type TransactionGroup = {
  label: string;
  items: TransactionItemData[];
};

type TransactionListProps = {
  groups: TransactionGroup[];
  emptyDescription?: string;
  emptyTitle?: string;
};

export function TransactionList({
  emptyDescription = "Quando aggiungi una transazione, apparira qui.",
  emptyTitle = "Nessuna transazione",
  groups,
}: TransactionListProps) {
  const hasItems = groups.some((group) => group.items.length > 0);

  if (!hasItems) {
    return (
      <EmptyState
        description={emptyDescription}
        title={emptyTitle}
        variant="transactions"
      />
    );
  }

  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <section className="space-y-2" key={group.label}>
          <h2 className="px-1 text-sm font-semibold text-foreground">
            {group.label}
          </h2>
          <Card>
            <CardContent className="py-1">
              <motion.div
                initial="hidden"
                animate="show"
                variants={listContainer}
              >
              {group.items.map((item) => (
                <motion.div
                  key={`${group.label}-${item.id ?? item.title}`}
                  variants={listItem}
                >
                  <TransactionItem {...item} />
                </motion.div>
              ))}
              </motion.div>
            </CardContent>
          </Card>
        </section>
      ))}
    </div>
  );
}
