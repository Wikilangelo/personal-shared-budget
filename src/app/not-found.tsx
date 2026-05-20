import Link from "next/link";

import { AppShell } from "@/components/app/app-shell";
import { EmptyState } from "@/components/finance/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <AppShell>
      <div className="space-y-4">
        <EmptyState
          description="La pagina che cerchi non esiste o non e piu disponibile."
          title="Pagina non trovata"
          variant="analytics"
        />
        <Button asChild className="w-full">
          <Link href="/">Torna alla dashboard</Link>
        </Button>
      </div>
    </AppShell>
  );
}
