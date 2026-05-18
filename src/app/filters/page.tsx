import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { FilterPanel } from "@/components/finance/filter-panel";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function FiltersPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.filters.title} subtitle={t.filters.subtitle} />
      <FilterPanel />
    </AppShell>
  );
}
