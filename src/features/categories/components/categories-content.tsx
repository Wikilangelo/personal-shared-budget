"use client";

import { useMemo, useState } from "react";
import { Archive, Pencil, Plus } from "lucide-react";

import { CategoryForm, CategoryInsightsCard } from "@/components/finance/categories";
import { CategoryBadge } from "@/components/finance/category-badge";
import { EmptyState } from "@/components/finance/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getCategoryIcon, getCategoryTone } from "@/lib/finance/formatters";
import { useFinanceStore } from "@/stores/finance-store";
import type { Category, CreateCategoryInput } from "@/types/domain";

export function CategoriesContent() {
  const { supabase } = useAuth();
  const categories = useFinanceStore((state) => state.categories);
  const transactions = useFinanceStore((state) => state.transactions);
  const addCategory = useFinanceStore((state) => state.addCategory);
  const updateCategory = useFinanceStore((state) => state.updateCategory);
  const archiveCategory = useFinanceStore((state) => state.archiveCategory);
  const isMutating = useFinanceStore((state) => state.isMutating);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const grouped = useMemo(
    () => [
      {
        items: categories.filter((category) => category.type === "expense"),
        label: "Uscite",
      },
      {
        items: categories.filter((category) => category.type === "income"),
        label: "Entrate",
      },
      {
        items: categories.filter((category) => category.type === "both"),
        label: "Entrambe",
      },
    ],
    [categories],
  );

  async function handleCreate(input: CreateCategoryInput) {
    if (!supabase) {
      return false;
    }

    const created = await addCategory(supabase, input);
    setIsCreating(false);
    return Boolean(created);
  }

  async function handleUpdate(category: Category, input: CreateCategoryInput) {
    if (!supabase) {
      return false;
    }

    const updated = await updateCategory(supabase, category.id, input);
    setEditingId(null);
    return Boolean(updated);
  }

  async function handleArchive(category: Category) {
    if (!supabase) {
      return;
    }

    await archiveCategory(supabase, category.id);
  }

  if (categories.length === 0 && !isCreating) {
    return (
      <div className="space-y-4">
        <EmptyState
          description="Crea la prima categoria per organizzare meglio entrate e uscite."
          title="Nessuna categoria"
          variant="categories"
        />
        <Button className="w-full" onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4" />
          Crea categoria
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <CategoryInsightsCard categories={categories} transactions={transactions} />

      {isCreating ? (
        <CategoryForm
          isSaving={isMutating}
          onCancel={() => setIsCreating(false)}
          onSubmit={handleCreate}
        />
      ) : (
        <Button className="w-full" onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4" />
          Nuova categoria
        </Button>
      )}

      {grouped.map((group) =>
        group.items.length > 0 ? (
          <section className="space-y-2" key={group.label}>
            <h2 className="px-1 text-sm font-semibold text-foreground">
              {group.label}
            </h2>
            <Card>
              <CardContent className="py-1">
                {group.items.map((category) =>
                  editingId === category.id ? (
                    <div className="border-b py-3 last:border-0" key={category.id}>
                      <CategoryForm
                        category={category}
                        isSaving={isMutating}
                        onCancel={() => setEditingId(null)}
                        onSubmit={(input) => handleUpdate(category, input)}
                      />
                    </div>
                  ) : (
                    <CategoryRow
                      category={category}
                      key={category.id}
                      onArchive={() => handleArchive(category)}
                      onEdit={() => setEditingId(category.id)}
                    />
                  ),
                )}
              </CardContent>
            </Card>
          </section>
        ) : null,
      )}
    </div>
  );
}

function CategoryRow({
  category,
  onArchive,
  onEdit,
}: {
  category: Category;
  onArchive: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center gap-3 border-b py-3 last:border-0">
      <CategoryBadge
        icon={getCategoryIcon(category.icon)}
        tone={getCategoryTone(category)}
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">
          {category.name}
        </span>
        <span className="mt-1 block text-xs text-muted-foreground">
          {category.type === "both"
            ? "Entrate e uscite"
            : category.type === "income"
              ? "Entrata"
              : "Uscita"}
        </span>
      </span>
      <Button onClick={onEdit} size="icon" type="button" variant="ghost">
        <Pencil className="h-4 w-4" />
      </Button>
      <Button
        className="text-danger"
        onClick={onArchive}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Archive className="h-4 w-4" />
      </Button>
    </div>
  );
}
