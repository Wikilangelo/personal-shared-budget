"use client";

import { BarChart3, FolderOpen, ReceiptText, Users } from "lucide-react";
import { motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";

type EmptyStateProps = {
  title: string;
  description: string;
  variant: "transactions" | "categories" | "analytics" | "shared";
};

const icons = {
  transactions: ReceiptText,
  categories: FolderOpen,
  analytics: BarChart3,
  shared: Users,
};

export function EmptyState({ title, description, variant }: EmptyStateProps) {
  const Icon = icons[variant];

  return (
    <Card className="shadow-none">
      <CardContent className="flex flex-col items-center py-9 text-center">
        <motion.span
          animate={{ opacity: 1, scale: 1 }}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary"
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <Icon className="h-6 w-6" />
        </motion.span>
        <h2 className="mt-4 text-base font-semibold text-foreground">{title}</h2>
        <p className="mt-2 max-w-64 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
