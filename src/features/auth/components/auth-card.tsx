"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { WalletCards } from "lucide-react";

import { InlineFeedback } from "@/components/feedback/inline-feedback";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { signInWithPassword, signUpWithPassword } from "@/services/supabase/auth-service";
import { useAuth } from "@/features/auth/hooks/use-auth";

type AuthCardProps = {
  mode: "sign-in" | "sign-up";
};

export function AuthCard({ mode }: AuthCardProps) {
  const router = useRouter();
  const { isConfigured, refreshSession, supabase } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignUp = mode === "sign-up";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!supabase) {
      setError("Configura Supabase prima di accedere.");
      return;
    }

    if (!email.trim() || password.length < 6) {
      setError("Inserisci email e una password di almeno 6 caratteri.");
      return;
    }

    setIsSubmitting(true);

    if (isSignUp) {
      const result = await signUpWithPassword(supabase, {
          displayName: displayName.trim() || undefined,
          email: email.trim(),
          password,
        });

      setIsSubmitting(false);

      if (result.error || !result.data) {
        setError(result.error ?? "Non siamo riusciti a creare l'account.");
        return;
      }

      if (!result.data.hasSession) {
        setMessage(
          "Account creato. Controlla la posta per confermare l'email, poi accedi.",
        );
        return;
      }

      await refreshSession();
      setMessage("Account creato.");
      router.replace("/");
      return;
    }

    const result = await signInWithPassword(supabase, {
      email: email.trim(),
      password,
    });

    setIsSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    await refreshSession();
    router.replace("/");
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[430px] items-center bg-background px-5 py-8">
      <div className="w-full space-y-6">
        <div className="space-y-3 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
            <WalletCards className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-foreground">
              {isSignUp ? "Crea il tuo budget" : "Bentornato"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {isSignUp
                ? "Parti con categorie e wallet gia pronti."
                : "Accedi al tuo spazio personale."}
            </p>
          </div>
        </div>

        <Card>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {isSignUp ? (
                <Input
                  autoComplete="name"
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="Nome"
                  value={displayName}
                />
              ) : null}
              <Input
                autoComplete="email"
                inputMode="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email"
                type="email"
                value={email}
              />
              <Input
                autoComplete={isSignUp ? "new-password" : "current-password"}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                type="password"
                value={password}
              />

              {!isConfigured ? (
                <InlineFeedback>
                  Aggiungi le variabili Supabase nel file ambiente.
                </InlineFeedback>
              ) : null}

              {error ? (
                <InlineFeedback>{error}</InlineFeedback>
              ) : null}

              {message ? (
                <InlineFeedback tone="success">{message}</InlineFeedback>
              ) : null}

              <Button className="w-full" disabled={isSubmitting} type="submit">
                {isSubmitting
                  ? "Un momento..."
                  : isSignUp
                    ? "Crea account"
                    : "Accedi"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          {isSignUp ? "Hai gia un account?" : "Non hai ancora un account?"}{" "}
          <Link
            className="font-semibold text-primary"
            href={isSignUp ? "/auth/sign-in" : "/auth/sign-up"}
          >
            {isSignUp ? "Accedi" : "Registrati"}
          </Link>
        </p>
      </div>
    </div>
  );
}
