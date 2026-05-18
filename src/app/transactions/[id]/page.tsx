import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { TransactionEditContent } from "@/features/transactions/components/transaction-edit-content";

type TransactionDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TransactionDetailPage({
  params,
}: TransactionDetailPageProps) {
  const { id } = await params;

  return (
    <AppShell>
      <PageHeader
        title="Modifica transazione"
        subtitle="Aggiorna o elimina il movimento locale."
      />
      <TransactionEditContent transactionId={id} />
    </AppShell>
  );
}
