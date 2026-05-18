"use client";

import { CategoryGroupList } from "@/features/categories/components/category-group-list";
import { useFinanceStore } from "@/stores/finance-store";

export function CategoriesContent() {
  const categories = useFinanceStore((state) => state.categories);

  return (
    <CategoryGroupList
      groups={[
        {
          label: "Spese frequenti",
          items: categories.slice(0, 4),
        },
        {
          label: "Entrate e benessere",
          items: categories.slice(4, 7),
        },
        {
          label: "Altro",
          items: categories.slice(7),
        },
      ]}
    />
  );
}
