import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function QuickActionCard() {
  return (
    <Card className="border-primary/20 bg-primary-soft shadow-none">
      <CardContent className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Registra una spesa
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Aggiungi una transazione in pochi secondi.
          </p>
        </div>
        <Button asChild size="icon">
          <Link href="/add" aria-label="Aggiungi transazione">
            <Plus className="h-5 w-5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
