"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse, LayoutGrid, Stethoscope, CalendarClock, MapPinned, History, LogOut, X } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid },
  { href: "/dashboard/doctors", label: "Find doctors", icon: Stethoscope },
  { href: "/dashboard/appointments", label: "Appointment history", icon: History },
  { href: "/dashboard/nearby", label: "Nearby diagnostics", icon: MapPinned },
];

export default function Sidebar({
  open,
  onClose,
  onLogout,
}: {
  open?: boolean;
  onClose?: () => void;
  onLogout?: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink/30 lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-sand-200/70 bg-gradient-to-b from-teal-50/60 via-sand-50 to-sand-50 transition-transform duration-200 dark:border-white/10 dark:from-teal-900/20 dark:via-ink dark:to-ink lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-coral-500">
              <HeartPulse className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-lg font-bold text-ink dark:text-sand-50">MediCare</span>
          </Link>
          <button onClick={onClose} className="text-ink/40 dark:text-sand-50/40 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 flex flex-1 flex-col gap-1 px-4">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal-700 text-white shadow-card"
                    : "text-ink/60 hover:bg-sand-100 hover:text-ink dark:text-sand-50/60 dark:hover:bg-white/5 dark:hover:text-sand-50"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="m-4 rounded bg-teal-50 p-4 dark:bg-white/5">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">Need urgent care?</p>
          <p className="mt-1 text-xs text-ink/50 dark:text-sand-50/50">
            Browse same-day slots from doctors available right now.
          </p>
          <Link
            href="/dashboard/doctors"
            className="mt-3 inline-block text-xs font-bold text-coral-500 hover:text-coral-600"
          >
            Book now →
          </Link>
        </div>

        {onLogout && (
          <div className="border-t border-sand-100 p-4 dark:border-white/10">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded px-3.5 py-2.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
            >
              <LogOut className="h-4.5 w-4.5" />
              Log out
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
