import { Calendar } from "lucide-react";

import { Input } from "@/components/ui/input";

type DateRangeFilterProps = {
  dateFrom?: string;
  dateTo?: string;
  onChange: (value: { dateFrom?: string; dateTo?: string }) => void;
};

export function DateRangeFilter({
  dateFrom,
  dateTo,
  onChange,
}: DateRangeFilterProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <DateInput
        label="Da"
        onChange={(value) => onChange({ dateFrom: value })}
        value={dateFrom}
      />
      <DateInput
        label="A"
        onChange={(value) => onChange({ dateTo: value })}
        value={dateTo}
      />
    </div>
  );
}

function DateInput({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (value: string | undefined) => void;
  value?: string;
}) {
  return (
    <div className="relative">
      <Input
        aria-label={label}
        onChange={(event) => onChange(event.target.value || undefined)}
        type="date"
        value={value ?? ""}
      />
      <Calendar className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}
