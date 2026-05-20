"use client";

import { useState, type FormEvent, type ReactNode } from "react";

import { CategoryBadge } from "@/components/finance/category-badge";
import { InlineFeedback } from "@/components/feedback/inline-feedback";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { getCategoryIcon, getCategoryTone } from "@/lib/finance/formatters";
import type {
  Category,
  CategoryType,
  CreateCategoryInput,
} from "@/types/domain";

type CategoryFormProps = {
  category?: Category;
  isSaving?: boolean;
  onCancel?: () => void;
  onSubmit: (input: CreateCategoryInput) => Promise<boolean>;
};

const iconOptions = [
  "ShoppingBasket",
  "Utensils",
  "Home",
  "Car",
  "HeartPulse",
  "Dumbbell",
  "Repeat",
  "Wallet",
  "MoreHorizontal",
];

const colorOptions = [
  "supermarket",
  "restaurant",
  "house",
  "transport",
  "health",
  "leisure",
  "subscriptions",
  "salary",
  "other",
];

export function CategoryForm({
  category,
  isSaving = false,
  onCancel,
  onSubmit,
}: CategoryFormProps) {
  const [name, setName] = useState(category?.name ?? "");
  const [icon, setIcon] = useState(category?.icon ?? "ShoppingBasket");
  const [color, setColor] = useState(category?.color ?? "supermarket");
  const [type, setType] = useState<CategoryType>(category?.type ?? "expense");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Dai un nome alla categoria.");
      return;
    }

    const saved = await onSubmit({
      color,
      icon,
      name: name.trim(),
      type,
    });

    if (!saved) {
      setError("Non siamo riusciti a salvare la categoria.");
    }
  }

  return (
    <Card>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            onChange={(event) => setName(event.target.value)}
            placeholder="Nome categoria"
            value={name}
          />

          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground">
              Tipo
            </label>
            <SegmentedControl
              className="grid-cols-3"
              onChange={setType}
              options={[
                { label: "Entrata", value: "income" },
                { label: "Uscita", value: "expense" },
                { label: "Entrambe", value: "both" },
              ]}
              value={type}
            />
          </div>

          <Picker
            label="Icona"
            options={iconOptions}
            renderOption={(value) => {
              const Icon = getCategoryIcon(value);
              return <Icon className="h-4 w-4" />;
            }}
            selected={icon}
            onSelect={setIcon}
          />

          <Picker
            label="Colore"
            options={colorOptions}
            renderOption={(value) => (
              <CategoryBadge
                icon={getCategoryIcon(icon)}
                size="sm"
                tone={getCategoryTone({
                  color: value,
                  createdAt: "",
                  icon,
                  id: value,
                  name: value,
                  type,
                  updatedAt: "",
                })}
              />
            )}
            selected={color}
            onSelect={setColor}
          />

          {error ? (
            <InlineFeedback>{error}</InlineFeedback>
          ) : null}

          <div className="grid grid-cols-2 gap-3">
            {onCancel ? (
              <Button onClick={onCancel} type="button" variant="secondary">
                Annulla
              </Button>
            ) : null}
            <Button className={onCancel ? "" : "col-span-2"} disabled={isSaving}>
              {isSaving ? "Salvo..." : category ? "Salva" : "Crea categoria"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function Picker({
  label,
  onSelect,
  options,
  renderOption,
  selected,
}: {
  label: string;
  onSelect: (value: string) => void;
  options: string[];
  renderOption: (value: string) => ReactNode;
  selected: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            className={
              option === selected
                ? "grid h-10 min-w-10 place-items-center rounded-2xl border border-primary bg-primary-soft px-3 text-primary"
                : "grid h-10 min-w-10 place-items-center rounded-2xl border bg-white px-3 text-muted-foreground shadow-sm"
            }
            key={option}
            onClick={() => onSelect(option)}
            type="button"
          >
            {renderOption(option)}
          </button>
        ))}
      </div>
    </div>
  );
}
