import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { TransactionsContent } from "@/features/transactions/components/transactions-content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function TransactionsPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.transactions.title} subtitle={t.transactions.subtitle} />

      <TransactionsContent />
    </AppShell>
  );
}
