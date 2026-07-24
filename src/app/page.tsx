"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HeartPulse,
  Stethoscope,
  MapPinned,
  ClipboardList,
  CalendarCheck2,
  ShieldCheck,
  Search,
  CheckCircle2,
  ArrowRight,
  Star,
} from "lucide-react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import Button from "@/components/ui/Button";

const features = [
  {
    icon: Stethoscope,
    title: "Find the right doctor",
    desc: "Search verified specialists by name or specialization and see who's available right now.",
  },
  {
    icon: CalendarCheck2,
    title: "Book in seconds",
    desc: "Pick a date, choose a time slot (or set your own), and your request goes straight to the doctor.",
  },
  {
    icon: MapPinned,
    title: "Nearby diagnostics",
    desc: "See diagnostic centers around you on a live map, and mark your own trusted spots.",
  },
  {
    icon: ClipboardList,
    title: "Track every visit",
    desc: "Every appointment — pending, accepted, or completed — stays organized in one history view.",
  },
];

const steps = [
  { icon: Search, title: "Search", desc: "Browse doctors by specialty, name, or availability." },
  { icon: CalendarCheck2, title: "Book", desc: "Choose a slot that fits your day and confirm." },
  { icon: CheckCircle2, title: "Confirmed", desc: "Get an email the moment your doctor accepts." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-sand-50 dark:bg-ink">
      <LandingNavbar />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl dark:bg-teal-400/10" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-coral-100/50 blur-3xl dark:bg-coral-400/5" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-700 dark:border-teal-400/20 dark:bg-white/5 dark:text-teal-300">
              <HeartPulse className="h-3.5 w-3.5" />
              Trusted by 4,900+ patients
            </span>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-ink dark:text-sand-50 sm:text-5xl">
              Healthcare, without the waiting room.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/60 dark:text-sand-50/60">
              Find verified doctors, book a slot that fits your day, and keep every visit on
              record — one calm dashboard for you and your family.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/register">
                <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Get started free
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="ghost">
                  I already have an account
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-sand-200 pt-6 dark:border-white/10">
              {[
                ["230+", "Verified doctors"],
                ["4.9k+", "Patients served"],
                ["24/7", "Booking support"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-xl font-bold text-ink dark:text-sand-50">{value}</p>
                  <p className="text-[11px] text-ink/45 dark:text-sand-50/45">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero mockup card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="relative rounded border border-sand-200 bg-white p-6 shadow-card dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 dark:text-sand-50/40">
                    Today's schedule
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-ink dark:text-sand-50">3 appointments</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                  <CalendarCheck2 className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                {[
                  { name: "Dr. Anika Rahman", role: "Cardiologist", time: "10:30 AM", tone: "success" },
                  { name: "Dr. Farid Islam", role: "Dermatologist", time: "1:00 PM", tone: "warning" },
                  { name: "Dr. Meera Sen", role: "Pediatrician", time: "4:15 PM", tone: "info" },
                ].map((appt) => (
                  <div
                    key={appt.name}
                    className="flex items-center justify-between rounded border border-sand-100 px-3.5 py-2.5 dark:border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                        {appt.name.split(" ")[1]?.charAt(0) || "D"}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink dark:text-sand-50">{appt.name}</p>
                        <p className="text-[10.5px] text-ink/45 dark:text-sand-50/45">{appt.role}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-ink/50 dark:text-sand-50/50">{appt.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -12, y: -6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -left-6 -top-6 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-card dark:bg-ink sm:flex"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-semibold text-ink dark:text-sand-50">Appointment confirmed</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12, y: 6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="absolute -bottom-6 -right-4 hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-card dark:bg-ink sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulseDot" />
              <span className="text-xs font-semibold text-ink dark:text-sand-50">Dr. Sen — available now</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-coral-500">Everything in one place</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-sand-50">
            Built for how care actually happens
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="rounded border border-sand-200 bg-white p-6 shadow-card transition-shadow hover:shadow-[0_10px_28px_-10px_rgba(14,42,43,0.22)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink dark:text-sand-50">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/55 dark:text-sand-50/55">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="bg-white py-20 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-xl text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-coral-500">Simple by design</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-sand-50">Three steps to care</h2>
          </motion.div>

          <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
            <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-sand-200 dark:bg-white/10 sm:block" />
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-teal-700 text-white shadow-card">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink dark:text-sand-50">{title}</h3>
                <p className="mt-1.5 max-w-[220px] text-sm text-ink/55 dark:text-sand-50/55">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-4 rounded border border-sand-200 bg-white px-8 py-10 text-center shadow-card dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-base font-bold text-ink dark:text-sand-50">Your data, protected</p>
              <p className="text-sm text-ink/55 dark:text-sand-50/55">Encrypted end to end, always in your control.</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
            <span className="ml-2 text-sm font-semibold text-ink/60 dark:text-sand-50/60">4.9 average rating</span>
          </div>
        </motion.div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded bg-gradient-to-br from-teal-700 to-teal-900 px-8 py-14 text-center"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-coral-500/10 blur-2xl" />
          <h2 className="font-display text-3xl font-bold text-white">Ready to take control of your care?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-teal-100/80">
            Create your free account and book your first appointment in under two minutes.
          </p>
          <Link href="/register" className="mt-7 inline-block">
            <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Create your account
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-sand-200 py-10 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-coral-500">
              <HeartPulse className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="font-display text-sm font-bold text-ink dark:text-sand-50">MediCare</span>
          </div>
          <p className="text-xs text-ink/40 dark:text-sand-50/40">
            © {new Date().getFullYear()} MediCare. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
