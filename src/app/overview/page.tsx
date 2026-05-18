import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { OverviewContent } from "@/features/overview/components/overview-content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function OverviewPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.overview.title} subtitle={t.overview.subtitle} />

      <OverviewContent />
    </AppShell>
  );
}
