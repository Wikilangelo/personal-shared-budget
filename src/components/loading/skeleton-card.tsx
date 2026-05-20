import { cn } from "@/lib/utils";

type SkeletonCardProps = {
  className?: string;
  rows?: number;
};

export function SkeletonCard({ className, rows = 3 }: SkeletonCardProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-3xl border bg-white p-4 shadow-soft", className)}
    >
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-24 rounded-full bg-slate-100" />
        {Array.from({ length: rows }).map((_, index) => (
          <div
            className="h-3 rounded-full bg-slate-100"
            key={index}
            style={{ width: `${86 - index * 14}%` }}
          />
        ))}
      </div>
    </div>
  );
}
