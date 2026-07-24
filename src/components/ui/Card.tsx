import { HTMLAttributes, ReactNode } from "react";

export function Card({
  children,
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded border border-sand-200 bg-white shadow-card transition-colors dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon,
  accent = "teal",
}: {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  accent?: "teal" | "coral";
}) {
  const accentClasses =
    accent === "coral"
      ? "bg-coral-50 text-coral-500 dark:bg-coral-500/10 dark:text-coral-300"
      : "bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300";
  return (
    <Card className="flex items-center gap-4 p-5">
      {icon && (
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded ${accentClasses}`}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-ink/50 dark:text-sand-50/50">{label}</p>
        <p className="mt-0.5 text-2xl font-bold text-ink dark:text-sand-50">{value}</p>
      </div>
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded border border-dashed border-sand-200 bg-sand-50/50 px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.02]">
      {icon && <div className="text-teal-300 dark:text-teal-400/60">{icon}</div>}
      <div>
        <p className="font-semibold text-ink dark:text-sand-50">{title}</p>
        {description && <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">{description}</p>}
      </div>
      {action}
    </div>
  );
}
