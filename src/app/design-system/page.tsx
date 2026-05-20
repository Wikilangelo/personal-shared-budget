"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  FolderOpen,
  Home,
  ShoppingBasket,
  Users,
  WalletCards,
} from "lucide-react";
import type { ReactNode } from "react";

import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { AddTransactionForm } from "@/components/finance/add-transaction-form";
import { CategoryBadge } from "@/components/finance/category-badge";
import { EmptyState } from "@/components/finance/empty-state";
import { FilterPanel } from "@/components/finance/filter-panel";
import { SummaryCard } from "@/components/finance/summary-card";
import { TransactionList } from "@/components/finance/transaction-list";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createTransactionGroups } from "@/features/finance/adapters";
import { designTokens } from "@/lib/design-tokens";
import { mockCategories, mockTransactions } from "@/lib/mock-data";

export default function DesignSystemPage() {
  return (
    <AppShell>
      <PageHeader
        title="Design system"
        subtitle="Componenti, token e stati base dell'interfaccia."
      />

      <div className="space-y-8">
        <PreviewSection title="Colori">
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(designTokens.colors).slice(0, 12).map(([name, value]) => (
              <Card className="shadow-none" key={name}>
                <CardContent className="space-y-3">
                  <span
                    className="block h-10 rounded-2xl border"
                    style={{ backgroundColor: value }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-foreground">{name}</p>
                    <p className="text-xs text-muted-foreground">{value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection title="Tipografia">
          <Card>
            <CardContent className="space-y-3">
              <p className="text-xl font-semibold">Titolo pagina</p>
              <p className="text-sm font-semibold">Titolo sezione</p>
              <p className="text-4xl font-bold">€ 1.243,56</p>
              <p className="text-lg font-semibold">€ 652,45</p>
              <p className="text-xs text-muted-foreground">
                Metadata e testo secondario
              </p>
            </CardContent>
          </Card>
        </PreviewSection>

        <PreviewSection title="Summary cards">
          <div className="grid grid-cols-2 gap-3">
            <SummaryCard
              amount="€ 2.500,00"
              icon={ArrowUpRight}
              title="Entrate"
              trend="+12%"
              variant="income"
            />
            <SummaryCard
              amount="€ 1.243,56"
              icon={ArrowDownRight}
              title="Uscite"
              variant="expense"
            />
            <SummaryCard
              amount="€ 1.256,44"
              icon={WalletCards}
              title="Saldo mese"
              variant="balance"
            />
            <SummaryCard
              amount="€ 591,11"
              icon={Users}
              title="Condivise"
              variant="shared"
            />
          </div>
        </PreviewSection>

        <PreviewSection title="Categorie">
          <Card>
            <CardContent className="flex flex-wrap gap-2">
              <CategoryBadge
                icon={ShoppingBasket}
                label="Supermercato"
                tone="supermarket"
              />
              <CategoryBadge icon={Home} label="Casa" tone="house" />
              <CategoryBadge icon={Bell} label="Subscription" tone="subscriptions" />
              <CategoryBadge icon={FolderOpen} label="Altro" tone="other" />
            </CardContent>
          </Card>
        </PreviewSection>

        <PreviewSection title="Lista transazioni">
          <TransactionList
            groups={createTransactionGroups(
              mockTransactions.slice(0, 3),
              mockCategories,
            )}
          />
        </PreviewSection>

        <PreviewSection title="Form">
          <AddTransactionForm />
        </PreviewSection>

        <PreviewSection title="Filtri">
          <FilterPanel />
        </PreviewSection>

        <PreviewSection title="Empty states">
          <EmptyState
            description="Aggiungi la prima categoria per rendere più chiara la spesa."
            title="Nessuna categoria"
            variant="categories"
          />
        </PreviewSection>

        <PreviewSection title="Azioni">
          <div className="grid grid-cols-2 gap-3">
            <Button>Primaria</Button>
            <Button variant="secondary">Secondaria</Button>
          </div>
        </PreviewSection>
      </div>
    </AppShell>
  );
}

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="px-1 text-sm font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}
