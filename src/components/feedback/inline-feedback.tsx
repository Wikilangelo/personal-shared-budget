import { AlertCircle, CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";

type InlineFeedbackProps = {
  children: React.ReactNode;
  tone?: "danger" | "success";
};

export function InlineFeedback({
  children,
  tone = "danger",
}: InlineFeedbackProps) {
  const Icon = tone === "danger" ? AlertCircle : CheckCircle2;

  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-medium leading-5",
        tone === "danger"
          ? "bg-danger-soft text-danger"
          : "bg-primary-soft text-primary",
      )}
      role={tone === "danger" ? "alert" : "status"}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
