"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse, LayoutGrid, Stethoscope, Building2, CalendarCheck2, LogOut, X } from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutGrid },
  { href: "/admin/dashboard/departments", label: "Departments", icon: Building2 },
  { href: "/admin/dashboard/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/dashboard/appointments", label: "Appointments", icon: CalendarCheck2 },
];

export default function AdminSidebar({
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
      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-sand-200 bg-ink text-sand-50 transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-coral-500">
              <HeartPulse className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="block font-display text-base font-bold leading-tight">MediCare</span>
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-teal-300">
                Admin
              </span>
            </div>
          </Link>
          <button onClick={onClose} className="text-sand-50/50 lg:hidden">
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
                  active ? "bg-coral-500 text-white" : "text-sand-50/60 hover:bg-white/5 hover:text-sand-50"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="m-4 rounded bg-white/5 p-4">
          <p className="text-xs font-semibold text-sand-50">Pending approvals</p>
          <p className="mt-1 text-xs text-sand-50/50">
            Review requested appointments before patients arrive.
          </p>
        </div>

        {onLogout && (
          <div className="border-t border-white/10 p-4">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded px-3.5 py-2.5 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10"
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
