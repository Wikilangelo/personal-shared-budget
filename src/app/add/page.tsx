import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { AddTransactionForm } from "@/components/finance/add-transaction-form";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default function AddTransactionPage() {
  const t = getDictionary();

  return (
    <AppShell>
      <PageHeader title={t.add.title} subtitle={t.add.subtitle} />
      <AddTransactionForm />
    </AppShell>
  );
}
