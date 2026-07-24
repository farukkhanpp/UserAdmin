import { Loader2 } from "lucide-react";

export function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] w-full flex-col items-center justify-center gap-3 text-teal-600">
      <Loader2 className="h-7 w-7 animate-spin" />
      <p className="text-sm font-medium text-ink/50 dark:text-sand-50/50">{label}...</p>
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-sand-200 dark:bg-white/10 ${className}`} />;
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
}) {
  const tones = {
    neutral: "bg-sand-100 dark:bg-white/10 text-ink/60 dark:text-sand-50/60",
    success: "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
    warning: "bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300",
    danger: "bg-red-50 text-red-500 dark:bg-red-400/10 dark:text-red-300",
    info: "bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold capitalize ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
