"use client";

import Link from "next/link";
import { ChevronRight, FolderOpen, LogOut, Settings, UserRound } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/use-auth";

const moreItems = [
  {
    href: "/profile",
    label: "Profilo",
    description: "Dati personali e preferenze account",
    icon: UserRound,
    tone: "bg-personal-soft text-personal",
  },
  {
    href: "/settings",
    label: "Settings",
    description: "Valuta, notifiche e preferenze app",
    icon: Settings,
    tone: "bg-slate-100 text-slate-600",
  },
  {
    href: "/categories",
    label: "Categorie",
    description: "Aggiungi e modifica categorie",
    icon: FolderOpen,
    tone: "bg-primary-soft text-primary",
  },
];

export function MoreList() {
  const { signOutUser } = useAuth();

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="py-1">
          {moreItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                className="flex items-center gap-3 border-b py-4 last:border-0"
                href={item.href}
                key={item.href}
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${item.tone}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            );
          })}
        </CardContent>
      </Card>

      <Button
        className="w-full text-danger"
        onClick={signOutUser}
        type="button"
        variant="secondary"
      >
        <LogOut className="h-4 w-4" />
        Esci
      </Button>
    </div>
  );
}
