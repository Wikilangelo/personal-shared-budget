"use client";

import { Mail, ShieldCheck, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/use-auth";

export default function ProfilePage() {
  const { user } = useAuth();
  const displayName =
    user?.user_metadata.display_name ?? user?.email?.split("@")[0] ?? "Tu";

  return (
    <AppShell>
      <PageHeader title="Profilo" subtitle="Informazioni personali." />

      <div className="space-y-4">
        <Card>
          <CardContent className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-3xl bg-personal-soft text-personal">
              <UserRound className="h-7 w-7" />
            </span>
            <div>
              <p className="text-base font-semibold text-foreground">
                {displayName}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Membro casa</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-1">
            <ProfileRow
              icon={Mail}
              label="Email"
              value={user?.email ?? "Email non disponibile"}
            />
            <ProfileRow
              icon={ShieldCheck}
              label="Accesso"
              value="Protetto con Supabase"
            />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function ProfileRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b py-4 last:border-0">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-500">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}
