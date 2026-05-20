import { X } from "lucide-react";

import { cn } from "@/lib/utils";

type FilterChipProps = {
  label: string;
  onClear?: () => void;
  active?: boolean;
};

export function FilterChip({ active = true, label, onClear }: FilterChipProps) {
  return (
    <span
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-2xl border px-3 text-xs font-medium shadow-sm",
        active
          ? "border-primary/20 bg-primary-soft text-primary"
          : "bg-white text-muted-foreground",
      )}
    >
      {label}
      {onClear ? (
        <button
          aria-label={`Rimuovi filtro ${label}`}
          className="grid h-5 w-5 place-items-center rounded-full hover:bg-white/70"
          onClick={onClear}
          type="button"
        >
          <X className="h-3 w-3" />
        </button>
      ) : null}
    </span>
  );
}
