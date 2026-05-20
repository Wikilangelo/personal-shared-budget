import { Input } from "@/components/ui/input";

type AmountRangeFilterProps = {
  maxAmount?: number;
  minAmount?: number;
  onChange: (value: { maxAmount?: number; minAmount?: number }) => void;
};

export function AmountRangeFilter({
  maxAmount,
  minAmount,
  onChange,
}: AmountRangeFilterProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Input
        inputMode="decimal"
        onChange={(event) =>
          onChange({ minAmount: parseOptionalNumber(event.target.value) })
        }
        placeholder="Min"
        type="number"
        value={minAmount ?? ""}
      />
      <Input
        inputMode="decimal"
        onChange={(event) =>
          onChange({ maxAmount: parseOptionalNumber(event.target.value) })
        }
        placeholder="Max"
        type="number"
        value={maxAmount ?? ""}
      />
    </div>
  );
}

function parseOptionalNumber(value: string) {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
