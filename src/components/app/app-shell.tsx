"use client";

import type { ReactNode } from "react";

import { BottomNavigation } from "@/components/app/bottom-navigation";
import { InlineFeedback } from "@/components/feedback/inline-feedback";
import { SkeletonCard } from "@/components/loading/skeleton-card";
import { MotionContainer } from "@/components/ui/motion-container";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useFinanceStore } from "@/stores/finance-store";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const { error: authError, isConfigured, isLoading: isAuthLoading, user } = useAuth();
  const isFinanceLoading = useFinanceStore((state) => state.isLoading);
  const financeError = useFinanceStore((state) => state.error);

  if (!isConfigured) {
    return (
      <ShellFrame>
        <Card>
          <CardContent className="space-y-2">
            <p className="text-sm font-semibold text-foreground">
              Supabase non e configurato
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Aggiungi `NEXT_PUBLIC_SUPABASE_URL` e
              `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` per attivare login e database.
            </p>
          </CardContent>
        </Card>
      </ShellFrame>
    );
  }

  if (isAuthLoading || (!user && !authError)) {
    return (
      <ShellFrame>
        <AppSkeleton />
      </ShellFrame>
    );
  }

  if (authError) {
    return (
      <ShellFrame>
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-danger">{authError}</p>
          </CardContent>
        </Card>
      </ShellFrame>
    );
  }

  return (
    <ShellFrame>
      {isFinanceLoading ? (
        <AppSkeleton />
      ) : (
        <div className="space-y-5">
          {financeError ? (
            <InlineFeedback>{financeError}</InlineFeedback>
          ) : null}
          {children}
        </div>
      )}
      <BottomNavigation />
    </ShellFrame>
  );
}

function ShellFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-background shadow-[0_0_60px_rgba(15,23,42,0.04)] md:my-0">
      <main className="min-h-screen px-5 pb-[calc(8.5rem+env(safe-area-inset-bottom))] pt-6 sm:px-6 md:pt-8">
        <MotionContainer>{children}</MotionContainer>
      </main>
    </div>
  );
}

function AppSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Caricamento">
      <div className="space-y-2">
        <div className="h-4 w-24 animate-pulse rounded-full bg-slate-100" />
        <div className="h-8 w-52 animate-pulse rounded-full bg-slate-100" />
      </div>
      <SkeletonCard className="h-40" rows={4} />
      <div className="grid grid-cols-2 gap-3">
        <SkeletonCard className="h-28" rows={2} />
        <SkeletonCard className="h-28" rows={2} />
      </div>
      <SkeletonCard className="h-48" rows={5} />
    </div>
  );
}
