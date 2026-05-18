"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";

import { AddTransactionForm } from "@/components/finance/add-transaction-form";
import { EmptyState } from "@/components/finance/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFinanceStore } from "@/stores/finance-store";

type TransactionEditContentProps = {
  transactionId: string;
};

export function TransactionEditContent({
  transactionId,
}: TransactionEditContentProps) {
  const router = useRouter();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const transaction = useFinanceStore((state) =>
    state.transactions.find((item) => item.id === transactionId),
  );
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);

  if (!transaction) {
    return (
      <EmptyState
        description="La transazione non esiste più o è stata eliminata."
        title="Transazione non trovata"
        variant="transactions"
      />
    );
  }

  function handleDelete() {
    deleteTransaction(transactionId);
    router.push("/transactions");
  }

  return (
    <div className="space-y-5">
      <AddTransactionForm mode="edit" transaction={transaction} />

      <Card className="border-danger/20 bg-danger-soft shadow-none">
        <CardContent className="space-y-3">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Elimina transazione
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Rimuove il movimento dallo storico locale e aggiorna subito dashboard
              e overview.
            </p>
          </div>
          {isConfirmingDelete ? (
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => setIsConfirmingDelete(false)}
                type="button"
                variant="secondary"
              >
                Annulla
              </Button>
              <Button
                className="bg-danger text-white hover:bg-danger"
                onClick={handleDelete}
                type="button"
              >
                Conferma
              </Button>
            </div>
          ) : (
            <Button
              className="w-full bg-danger text-white hover:bg-danger"
              onClick={() => setIsConfirmingDelete(true)}
              type="button"
            >
              <Trash2 className="h-4 w-4" />
              Elimina
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
