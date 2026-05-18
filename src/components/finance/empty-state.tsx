import { BarChart3, FolderOpen, ReceiptText } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

type EmptyStateProps = {
  title: string;
  description: string;
  variant: "transactions" | "categories" | "analytics";
};

const icons = {
  transactions: ReceiptText,
  categories: FolderOpen,
  analytics: BarChart3,
};

export function EmptyState({ title, description, variant }: EmptyStateProps) {
  const Icon = icons[variant];

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col items-center py-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Icon className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-base font-semibold text-foreground">{title}</h2>
        <p className="mt-2 max-w-64 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
