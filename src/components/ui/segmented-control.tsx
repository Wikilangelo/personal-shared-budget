"use client";

import { cn } from "@/lib/utils";

type SegmentedOption<T extends string> = {
  label: string;
  value: T;
};

type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange?: (value: T) => void;
  className?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div className={cn("grid gap-2", className)}>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            className={cn(
              "h-12 rounded-2xl border bg-white px-4 text-sm font-medium text-muted-foreground shadow-sm transition active:scale-[0.98]",
              isActive && "border-primary bg-primary-soft text-primary",
            )}
            key={option.value}
            onClick={() => onChange?.(option.value)}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
