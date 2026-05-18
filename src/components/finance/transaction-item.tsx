import Link from "next/link";

import { CategoryBadge } from "@/components/finance/category-badge";
import type { TransactionItemData } from "@/components/finance/types";
import { cn } from "@/lib/utils";

type TransactionItemProps = TransactionItemData & {
  className?: string;
};

export function TransactionItem({
  id,
  title,
  amount,
  date,
  category,
  scope,
  paidBy,
  type,
  className,
}: TransactionItemProps) {
  const isIncome = type === "income";

  const content = (
    <article
      className={cn(
        "flex items-center gap-3 border-b py-3 transition last:border-0",
        id && "rounded-2xl hover:bg-slate-50 active:scale-[0.99]",
        className,
      )}
    >
      <CategoryBadge icon={category.icon} tone={category.tone} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <span>{scope === "shared" ? "Condivisa" : "Personale"}</span>
          <span>•</span>
          <span>{paidBy}</span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-medium",
              scope === "shared"
                ? "bg-shared-soft text-shared"
                : "bg-personal-soft text-personal",
            )}
          >
            {scope === "shared" ? "Shared" : "Personal"}
          </span>
        </div>
      </div>
      <div className="text-right">
        <p
          className={cn(
            "text-sm font-semibold",
            isIncome ? "text-primary" : "text-foreground",
          )}
        >
          {amount}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{date}</p>
      </div>
    </article>
  );

  if (!id) {
    return content;
  }

  return (
    <Link href={`/transactions/${id}`} className="block">
      {content}
    </Link>
  );
}
