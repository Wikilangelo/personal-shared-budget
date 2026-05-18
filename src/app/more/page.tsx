import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { MoreList } from "@/components/finance/more-list";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function MorePage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.more.title} subtitle={t.more.subtitle} />
      <MoreList />
    </AppShell>
  );
}
