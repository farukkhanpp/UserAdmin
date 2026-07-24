"use client";

import { useRef, useState } from "react";
import { Menu, ChevronDown, User as UserIcon } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";
import { AuthUser } from "@/types/auth.types";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function Topbar({
  title,
  user,
  onMenuClick,
  onLogout,
}: {
  title: string;
  user: AuthUser | null;
  onMenuClick: () => void;
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false));

  const displayName = user ? `${user.first_name || ""} ${user.last_name || ""}`.trim() : "";

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-sand-200 bg-sand-50/90 px-6 py-4 backdrop-blur transition-colors dark:border-white/10 dark:bg-ink/90">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="text-ink/60 dark:text-sand-50/60 lg:hidden">
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="font-display text-lg font-bold text-ink dark:text-sand-50">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-2.5 rounded border border-sand-200 bg-white px-3 py-1.5 hover:border-teal-200 dark:border-white/10 dark:bg-white/5 dark:hover:border-teal-400/50"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700 dark:bg-teal-400/20 dark:text-teal-300">
              {(displayName || user?.email || "U").charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-xs font-semibold text-ink dark:text-sand-50">
                {displayName || "My account"}
              </span>
              <span className="block text-[11px] text-ink/45 dark:text-sand-50/45">{user?.email}</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-ink/40 dark:text-sand-50/40" />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-52 rounded border border-sand-200 bg-white p-1.5 shadow-card dark:border-white/10 dark:bg-ink dark:shadow-none">
              <div className="border-b border-sand-100 px-3 py-2 dark:border-white/10 sm:hidden">
                <p className="truncate text-xs font-semibold text-ink dark:text-sand-50">{user?.email}</p>
              </div>
              <button
                className="flex w-full items-center gap-2.5 rounded px-3 py-2 text-left text-sm font-medium text-ink/70 hover:bg-sand-100 dark:text-sand-50/70 dark:hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                <UserIcon className="h-4 w-4" /> My profile
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
