import { Plus } from "lucide-react";

import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { CategoriesContent } from "@/features/categories/components/categories-content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function CategoriesPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader
        action={
          <Button size="sm" variant="ghost">
            {t.categories.edit}
          </Button>
        }
        title={t.categories.title}
        subtitle={t.categories.subtitle}
      />

      <CategoriesContent />

      <Button className="mt-5 w-full" variant="ghost">
        <Plus className="h-4 w-4" />
        {t.categories.add}
      </Button>
    </AppShell>
  );
}
