import { Users } from "lucide-react";

import { cn } from "@/lib/utils";

type SharedExpenseBadgeProps = {
  paidBy: "Tu" | "Partner";
  scope: "personal" | "shared";
};

export function SharedExpenseBadge({ paidBy, scope }: SharedExpenseBadgeProps) {
  const isShared = scope === "shared";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        isShared
          ? "bg-shared-soft text-shared"
          : "bg-personal-soft text-personal",
      )}
    >
      {isShared ? <Users className="h-3 w-3" /> : null}
      {isShared ? `Condivisa · ${paidBy}` : "Personale"}
    </span>
  );
}
