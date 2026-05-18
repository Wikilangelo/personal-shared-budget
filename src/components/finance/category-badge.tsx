import type { LucideIcon } from "lucide-react";

import type { CategoryTone } from "@/components/finance/types";
import { cn } from "@/lib/utils";

export const categoryToneClasses: Record<CategoryTone, string> = {
  supermarket: "bg-primary-soft text-primary",
  restaurant: "bg-orange-50 text-orange-500",
  transport: "bg-shared-soft text-shared",
  house: "bg-danger-soft text-danger",
  salary: "bg-primary-soft text-primary",
  leisure: "bg-orange-50 text-orange-500",
  health: "bg-emerald-50 text-emerald-600",
  subscriptions: "bg-shared-soft text-shared",
  other: "bg-slate-100 text-slate-500",
};

type CategoryBadgeProps = {
  icon: LucideIcon;
  tone: CategoryTone;
  label?: string;
  size?: "sm" | "md";
  className?: string;
};

export function CategoryBadge({
  icon: Icon,
  tone,
  label,
  size = "md",
  className,
}: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-2xl font-medium",
        categoryToneClasses[tone],
        size === "md" ? "h-11 px-3 text-sm" : "h-9 px-2.5 text-xs",
        className,
      )}
    >
      <Icon className={cn(size === "md" ? "h-5 w-5" : "h-4 w-4")} />
      {label ? <span>{label}</span> : null}
    </span>
  );
}
