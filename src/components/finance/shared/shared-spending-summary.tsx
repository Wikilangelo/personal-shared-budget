"use client";

import { motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/finance/formatters";
import { listContainer, listItem } from "@/lib/motion/presets";
import type { CategoryBreakdown } from "@/types/domain";

type SharedSpendingSummaryProps = {
  breakdown: CategoryBreakdown[];
};

export function SharedSpendingSummary({
  breakdown,
}: SharedSpendingSummaryProps) {
  if (breakdown.length === 0) {
    return (
      <Card className="shadow-none">
        <CardContent className="py-5">
          <p className="text-sm font-semibold text-foreground">
            Nessuna spesa condivisa
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Quando aggiungi movimenti condivisi, qui vedrai le categorie piu
            rilevanti.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Categorie condivise
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Dove finiscono le spese di coppia.
          </p>
        </div>
        <motion.div
          animate="show"
          className="space-y-3"
          initial="hidden"
          variants={listContainer}
        >
          {breakdown.slice(0, 4).map((item) => (
            <motion.div
              className="space-y-2"
              key={item.categoryId}
              variants={listItem}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-foreground">
                  {item.categoryName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatCurrency(item.amount)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-shared"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  );
}
