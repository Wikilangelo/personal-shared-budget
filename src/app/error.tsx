"use client";

import { AppShell } from "@/components/app/app-shell";
import { EmptyState } from "@/components/finance/empty-state";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <AppShell>
      <div className="space-y-4">
        <EmptyState
          description="Qualcosa non e andato come previsto. Puoi riprovare senza perdere il lavoro gia salvato."
          title="Si e interrotto qualcosa"
          variant="analytics"
        />
        <Button className="w-full" onClick={reset}>
          Riprova
        </Button>
      </div>
    </AppShell>
  );
}
