import { Mail, UserRound } from "lucide-react";

import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfilePage() {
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
              <p className="text-base font-semibold text-foreground">Tu</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Household member
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-500">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground">
                  nome@email.com
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
