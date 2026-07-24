"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";

const highlights = [
  { icon: Stethoscope, text: "Verified specialists across every department" },
  { icon: ShieldCheck, text: "Your medical records, encrypted end to end" },
  { icon: HeartPulse, text: "Same-day slots for urgent consultations" },
];

export default function AuthShell({
  children,
  eyebrow,
  title,
  subtitle,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative grid min-h-screen grid-cols-1 bg-sand-50 transition-colors dark:bg-ink lg:grid-cols-2">
      {/* small centered divider line at the panel boundary */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-24 w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-sand-300 to-transparent lg:block" />

      {/* Brand / visual panel — 50% */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative hidden overflow-hidden bg-teal-800 px-12 py-14 text-sand-50 lg:flex lg:flex-col lg:justify-between"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-700/60"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-coral-500/10"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="relative z-10 flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded bg-coral-500">
            <HeartPulse className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">MediCare</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative z-10 mt-16"
        >
          <p className="font-display text-4xl font-bold leading-tight text-sand-50">
            Healthcare, without the waiting room.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-teal-100/80">
            Find the right doctor, book a slot that fits your day, and keep every
            visit on record — one calm dashboard for you and your family.
          </p>
        </motion.div>

        <ul className="relative z-10 mt-14 flex flex-col gap-4">
          {highlights.map(({ icon: Icon, text }, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              className="flex items-center gap-3 text-sm text-teal-50/90"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white/10">
                <Icon className="h-4 w-4" />
              </span>
              {text}
            </motion.li>
          ))}
        </ul>

        <div className="relative z-10 mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
          {[
            ["4.9k+", "Patients served"],
            ["230+", "Verified doctors"],
            ["24/7", "Booking support"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-xl font-bold">{value}</p>
              <p className="text-[11px] text-teal-100/60">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Form panel — 50% */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-coral-500">
              <HeartPulse className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold text-ink dark:text-sand-50">MediCare</span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-coral-500">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-ink dark:text-sand-50 sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-ink/55 dark:text-sand-50/55">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
