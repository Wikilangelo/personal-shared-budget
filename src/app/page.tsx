import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { DashboardContent } from "@/features/dashboard/components/dashboard-content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function DashboardPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.dashboard.greeting} subtitle={t.dashboard.subtitle} />

      <DashboardContent />
    </AppShell>
  );
}
