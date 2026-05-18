import { Card, CardContent } from "@/components/ui/card";

type PageCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  accent?: "green" | "purple" | "blue" | "red";
};

const accentClasses = {
  green: "bg-primary-soft text-primary",
  purple: "bg-shared-soft text-shared",
  blue: "bg-personal-soft text-personal",
  red: "bg-danger-soft text-danger",
};

export function PageCard({
  eyebrow,
  title,
  description,
  accent = "green",
}: PageCardProps) {
  return (
    <Card>
      <CardContent className="space-y-5">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${accentClasses[accent]}`}
        >
          {eyebrow}
        </span>
        <div className="space-y-2">
          <h1 className="text-xl font-semibold tracking-normal text-foreground">
            {title}
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
