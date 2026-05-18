import { ChevronRight } from "lucide-react";

import { CategoryBadge } from "@/components/finance/category-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getCategoryIcon, getCategoryTone } from "@/lib/finance/formatters";
import type { Category } from "@/types/domain";

type CategoryGroupListProps = {
  groups: Array<{
    label: string;
    items: Category[];
  }>;
};

export function CategoryGroupList({ groups }: CategoryGroupListProps) {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <section className="space-y-2" key={group.label}>
          <h2 className="px-1 text-sm font-semibold text-foreground">
            {group.label}
          </h2>
          <Card>
            <CardContent className="py-1">
              {group.items.map((category) => (
                <div
                  className="flex items-center gap-3 border-b py-3 last:border-0"
                  key={category.name}
                >
                  <CategoryBadge
                    icon={getCategoryIcon(category.icon)}
                    tone={getCategoryTone(category)}
                  />
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {category.name}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      ))}
    </div>
  );
}
