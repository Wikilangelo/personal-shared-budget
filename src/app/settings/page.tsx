import { Bell, Euro, ShieldCheck } from "lucide-react";

import { AppShell } from "@/components/app/app-shell";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent } from "@/components/ui/card";

const settings = [
  {
    label: "Valuta",
    value: "Euro",
    icon: Euro,
    tone: "bg-primary-soft text-primary",
  },
  {
    label: "Notifiche",
    value: "Attive",
    icon: Bell,
    tone: "bg-personal-soft text-personal",
  },
  {
    label: "Privacy",
    value: "Protetta con Supabase",
    icon: ShieldCheck,
    tone: "bg-slate-100 text-slate-600",
  },
];

export default function SettingsPage() {
  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Preferenze base dell'app." />

      <Card>
        <CardContent className="py-1">
          {settings.map((item) => {
            const Icon = item.icon;

            return (
              <section
                className="flex items-center gap-3 border-b py-4 last:border-0"
                key={item.label}
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-2xl ${item.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.value}
                  </p>
                </div>
              </section>
            );
          })}
        </CardContent>
      </Card>
    </AppShell>
  );
}
