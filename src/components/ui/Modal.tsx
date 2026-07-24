"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg animate-fadeUp rounded border border-sand-200 bg-white p-6 shadow-card dark:border-white/10 dark:bg-ink dark:shadow-none">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-ink dark:text-sand-50">{title}</h3>
          <button onClick={onClose} className="text-ink/40 hover:text-ink/70 dark:text-sand-50/40 dark:hover:text-sand-50/70">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
