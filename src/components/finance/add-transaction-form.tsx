"use client";

import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar } from "lucide-react";

import { CategoryBadge } from "@/components/finance/category-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Textarea } from "@/components/ui/textarea";
import { getCategoryIcon, getCategoryTone } from "@/lib/finance/formatters";
import { useFinanceStore } from "@/stores/finance-store";
import type {
  PaidBy,
  Transaction,
  TransactionScope,
  TransactionType,
} from "@/types/domain";

type TransactionFormProps = {
  transaction?: Transaction;
  mode?: "create" | "edit";
};

export function AddTransactionForm({
  transaction,
  mode = "create",
}: TransactionFormProps) {
  const router = useRouter();
  const categories = useFinanceStore((state) => state.categories);
  const accounts = useFinanceStore((state) => state.accounts);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const updateTransaction = useFinanceStore((state) => state.updateTransaction);

  const expenseCategories = useMemo(
    () =>
      categories.filter((category) =>
        transaction?.type === "income"
          ? category.type !== "expense"
          : category.type !== "income",
      ),
    [categories, transaction?.type],
  );

  const [type, setType] = useState<TransactionType>(
    transaction?.type ?? "expense",
  );
  const visibleCategories = categories.filter((category) =>
    type === "income" ? category.type !== "expense" : category.type !== "income",
  );
  const [amount, setAmount] = useState(
    transaction ? String(transaction.amount).replace(".", ",") : "45,80",
  );
  const [title, setTitle] = useState(transaction?.title ?? "Supermercato");
  const [categoryId, setCategoryId] = useState(
    transaction?.categoryId ?? expenseCategories[0]?.id ?? categories[0]?.id ?? "",
  );
  const [scope, setScope] = useState<TransactionScope>(
    transaction?.scope ?? "shared",
  );
  const [paidBy, setPaidBy] = useState<PaidBy>(transaction?.paidBy ?? "me");
  const [date, setDate] = useState(
    transaction?.transactionDate.slice(0, 10) ?? "2024-05-24",
  );
  const [note, setNote] = useState(transaction?.note ?? "");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const selectedCategory =
    visibleCategories.find((category) => category.id === categoryId) ??
    visibleCategories[0] ??
    categories[0];

  function cycleCategory() {
    if (visibleCategories.length === 0) {
      return;
    }

    const currentIndex = visibleCategories.findIndex(
      (category) => category.id === selectedCategory.id,
    );
    const nextCategory =
      visibleCategories[(currentIndex + 1) % visibleCategories.length];
    setCategoryId(nextCategory.id);
    setTitle(nextCategory.name);
  }

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType);
    const nextCategory = categories.find((category) =>
      nextType === "income"
        ? category.type !== "expense"
        : category.type !== "income",
    );

    if (nextCategory) {
      setCategoryId(nextCategory.id);
      setTitle(nextCategory.name);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const normalizedAmount = Number(amount.replace(",", "."));

    if (!normalizedAmount || normalizedAmount <= 0) {
      setError("Inserisci un importo valido.");
      return;
    }

    if (!selectedCategory) {
      setError("Seleziona una categoria.");
      return;
    }

    if (!date) {
      setError("Seleziona una data.");
      return;
    }

    const input = {
      title: title.trim() || selectedCategory.name,
      amount: normalizedAmount,
      type,
      scope,
      paidBy,
      categoryId: selectedCategory.id,
      accountId: transaction?.accountId ?? accounts[0]?.id ?? "acc_main",
      note: note.trim() || undefined,
      transactionDate: `${date}T12:00:00.000Z`,
    };

    if (mode === "edit" && transaction) {
      updateTransaction(transaction.id, input);
    } else {
      addTransaction(input);
    }

    setSaved(true);
    window.setTimeout(() => router.push("/transactions"), 350);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <SegmentedControl
        className="grid-cols-2"
        onChange={handleTypeChange}
        options={[
          { label: "Uscita", value: "expense" },
          { label: "Entrata", value: "income" },
        ]}
        value={type}
      />

      <Card>
        <CardContent className="space-y-3">
          <label className="text-xs font-medium text-muted-foreground">
            Importo
          </label>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-semibold text-muted-foreground">€</span>
            <Input
              aria-label="Importo"
              className="h-16 border-0 px-0 text-4xl font-bold shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
              inputMode="decimal"
              onChange={(event) => setAmount(event.target.value)}
              value={amount}
            />
          </div>
          <Input
            aria-label="Titolo"
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nome transazione"
            value={title}
          />
        </CardContent>
      </Card>

      <FormField label="Categoria">
        <button
          className="flex h-12 w-full items-center justify-between rounded-2xl border bg-white px-4 text-left text-sm font-medium shadow-sm"
          onClick={cycleCategory}
          type="button"
        >
          {selectedCategory ? (
            <CategoryBadge
              icon={getCategoryIcon(selectedCategory.icon)}
              label={selectedCategory.name}
              tone={getCategoryTone(selectedCategory)}
            />
          ) : (
            <span className="text-muted-foreground">Nessuna categoria</span>
          )}
          <span className="text-muted-foreground">Cambia</span>
        </button>
      </FormField>

      <FormField label="Tipo di spesa">
        <SegmentedControl
          className="grid-cols-2"
          onChange={setScope}
          options={[
            { label: "Personale", value: "personal" },
            { label: "Condivisa", value: "shared" },
          ]}
          value={scope}
        />
      </FormField>

      <FormField label="Pagato da">
        <SegmentedControl
          className="grid-cols-2"
          onChange={setPaidBy}
          options={[
            { label: "Tu", value: "me" },
            { label: "Partner", value: "partner" },
          ]}
          value={paidBy}
        />
      </FormField>

      <FormField label="Data">
        <div className="relative">
          <Input
            onChange={(event) => setDate(event.target.value)}
            type="date"
            value={date}
          />
          <Calendar className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </FormField>

      <FormField label="Note">
        <Textarea
          onChange={(event) => setNote(event.target.value)}
          placeholder="Aggiungi una nota..."
          value={note}
        />
      </FormField>

      {error ? (
        <p className="rounded-2xl bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}

      {saved ? (
        <p className="rounded-2xl bg-primary-soft px-4 py-3 text-sm font-medium text-primary">
          Transazione salvata.
        </p>
      ) : null}

      <Button className="w-full" type="submit">
        {mode === "edit" ? "Salva modifiche" : "Salva transazione"}
      </Button>
    </form>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
