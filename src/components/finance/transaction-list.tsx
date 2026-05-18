import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/finance/empty-state";
import { TransactionItem } from "@/components/finance/transaction-item";
import type { TransactionItemData } from "@/components/finance/types";

type TransactionGroup = {
  label: string;
  items: TransactionItemData[];
};

type TransactionListProps = {
  groups: TransactionGroup[];
};

export function TransactionList({ groups }: TransactionListProps) {
  const hasItems = groups.some((group) => group.items.length > 0);

  if (!hasItems) {
    return (
      <EmptyState
        description="Quando aggiungi una transazione, apparira qui."
        title="Nessuna transazione"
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
              {group.items.map((item) => (
                <TransactionItem key={`${group.label}-${item.title}`} {...item} />
              ))}
            </CardContent>
          </Card>
        </section>
      ))}
    </div>
  );
}
