"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="it">
      <body>
        <main className="mx-auto flex min-h-screen w-full max-w-[430px] items-center bg-background px-5">
          <div className="w-full rounded-3xl border bg-white p-5 text-center shadow-soft">
            <h1 className="text-lg font-semibold text-foreground">
              Qualcosa si e interrotto
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Riprova tra un momento. I dati gia salvati restano protetti.
            </p>
            <Button className="mt-5 w-full" onClick={reset}>
              Riprova
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
