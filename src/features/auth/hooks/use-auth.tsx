"use client";

import type { Session, User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { ensureUserSetup, signOut } from "@/services/supabase/auth-service";
import type { AppSupabaseClient } from "@/services/supabase/types";
import { useFinanceStore } from "@/stores/finance-store";

type AuthContextValue = {
  error: string | null;
  isConfigured: boolean;
  isLoading: boolean;
  session: Session | null;
  supabase: AppSupabaseClient | null;
  user: User | null;
  refreshSession: () => Promise<void>;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const authRoutes = ["/auth/sign-in", "/auth/sign-up"];

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const hydrateFinance = useFinanceStore((state) => state.hydrate);
  const clearFinanceData = useFinanceStore((state) => state.clearData);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const config = getSupabaseConfig();
  const supabase = useMemo(() => {
    if (!config.isConfigured) {
      return null;
    }

    try {
      return createSupabaseBrowserClient();
    } catch {
      return null;
    }
  }, [config.isConfigured]);

  const refreshSession = useCallback(async () => {
    if (!supabase) {
      setIsLoading(false);
      setError("Configura Supabase per usare l'app.");
      return;
    }

    setIsLoading(true);
    const {
      data: { session: nextSession },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) {
      setError(sessionError.message);
    }

    setSession(nextSession);

    if (nextSession?.user) {
      await ensureUserSetup(supabase, nextSession.user);
      await hydrateFinance(supabase);
    } else {
      clearFinanceData();
    }

    setIsLoading(false);
  }, [clearFinanceData, hydrateFinance, supabase]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshSession();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [refreshSession]);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);

      if (nextSession?.user) {
        void ensureUserSetup(supabase, nextSession.user).then(() =>
          hydrateFinance(supabase),
        );
      } else {
        clearFinanceData();
      }
    });

    return () => subscription.unsubscribe();
  }, [clearFinanceData, hydrateFinance, supabase]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const isAuthRoute = authRoutes.includes(pathname);

    if (!session && !isAuthRoute) {
      router.replace("/auth/sign-in");
    }

    if (session && isAuthRoute) {
      router.replace("/");
    }
  }, [isLoading, pathname, router, session]);

  const signOutUser = useCallback(async () => {
    if (!supabase) {
      return;
    }

    await signOut(supabase);
    clearFinanceData();
    setSession(null);
    router.replace("/auth/sign-in");
  }, [clearFinanceData, router, supabase]);

  const value = useMemo<AuthContextValue>(
    () => ({
      error,
      isConfigured: config.isConfigured,
      isLoading,
      refreshSession,
      session,
      signOutUser,
      supabase,
      user: session?.user ?? null,
    }),
    [
      config.isConfigured,
      error,
      isLoading,
      refreshSession,
      session,
      signOutUser,
      supabase,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve essere usato dentro AuthProvider.");
  }

  return context;
}
