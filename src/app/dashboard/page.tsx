"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  CalendarClock,
  Stethoscope,
  MapPinned,
  ClipboardList,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  CalendarDays,
  Clock,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchUserHistory } from "@/redux/slices/appointmentSlice";
import { Card, EmptyState } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Badge, Skeleton } from "@/components/ui/Loader";
import AppointmentRow from "@/components/dashboard/AppointmentRow";
import AppointmentsChart from "@/components/dashboard/AppointmentsChart";
import { normalizeStatus } from "@/utils/normalizeStatus";

const quickLinks = [
  { href: "/dashboard/doctors", label: "Find a doctor", desc: "Search & book a slot", icon: Stethoscope },
  { href: "/dashboard/nearby", label: "Nearby diagnostics", desc: "Centers around you", icon: MapPinned },
  { href: "/dashboard/appointments", label: "Appointment history", desc: "Past & upcoming visits", icon: ClipboardList },
];

export default function DashboardOverviewPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const { history, loading } = useAppSelector((s) => s.appointment);

  useEffect(() => {
    dispatch(fetchUserHistory())
      .unwrap()
      .catch((err: any) => toast.error(err || "Could not load your appointment history"));
  }, [dispatch]);

  const [refreshing, setRefreshing] = useState(false);
  async function handleRefresh() {
    setRefreshing(true);
    try {
      await dispatch(fetchUserHistory()).unwrap();
      toast.success("Refreshed");
    } catch (err: any) {
      toast.error(err || "Could not refresh");
    } finally {
      setRefreshing(false);
    }
  }

  const upcoming = history.filter((a) => {
    const st = normalizeStatus(a.status);
    return st !== "cancelled" && st !== "completed";
  });
  const completed = history.filter((a) => normalizeStatus(a.status) === "completed");

  const nextAppointment = useMemo(() => {
    return [...upcoming].sort((a, b) => (a.date > b.date ? 1 : a.date < b.date ? -1 : 0))[0] || null;
  }, [upcoming]);

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const initialLoading = loading && history.length === 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Header row */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-teal-800 text-sm font-bold text-white shadow-card">
            {(user?.first_name || user?.email || "U").charAt(0).toUpperCase()}
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">
              {user?.first_name ? `Welcome back, ${user.first_name}` : "Welcome back"}
            </h2>
            <p className="text-xs text-ink/45 dark:text-sand-50/45">{today} · {user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex h-9 w-9 items-center justify-center rounded border border-sand-200 text-ink/50 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:opacity-50 dark:border-white/10 dark:text-sand-50/50 dark:hover:border-teal-400/50 dark:hover:text-sand-50"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          </motion.button>
          <Link href="/dashboard/doctors">
            <Button icon={<Sparkles className="h-4 w-4" />}>Book an appointment</Button>
          </Link>
        </div>
      </motion.div>

      {/* KPI strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.4 }}
      >
        {initialLoading ? (
          <Card className="grid grid-cols-1 divide-y divide-sand-100 dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3.5 px-5 py-4">
                <Skeleton className="h-10 w-10 rounded" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-2.5 w-20" />
                  <Skeleton className="h-5 w-10" />
                </div>
              </div>
            ))}
          </Card>
        ) : (
          <Card className="grid grid-cols-1 divide-y divide-sand-100 dark:divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { label: "Upcoming visits", value: upcoming.length, icon: CalendarClock, tone: "text-teal-600 dark:text-teal-300", bg: "bg-teal-50 dark:bg-teal-400/10" },
              { label: "Completed visits", value: completed.length, icon: ClipboardList, tone: "text-coral-500 dark:text-coral-300", bg: "bg-coral-50 dark:bg-coral-400/10" },
              { label: "Total history", value: history.length, icon: TrendingUp, tone: "text-teal-600 dark:text-teal-300", bg: "bg-teal-50 dark:bg-teal-400/10" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3.5 px-5 py-4">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${stat.bg} ${stat.tone}`}>
                  <stat.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-ink/45 dark:text-sand-50/45">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-ink dark:text-sand-50">{stat.value}</p>
                </div>
              </div>
            ))}
          </Card>
        )}
      </motion.div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: chart + recent appointments */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
            <Card className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-ink dark:text-sand-50">Booking activity</h3>
                  <p className="text-xs text-ink/45 dark:text-sand-50/45">When your appointments were scheduled</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
                  <TrendingUp className="h-3 w-3" />
                  {history.length} total
                </span>
              </div>
              {initialLoading ? <Skeleton className="h-[240px] w-full" /> : <AppointmentsChart history={history} />}
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.4 }}>
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-ink dark:text-sand-50">Recent appointments</h3>
                <Link
                  href="/dashboard/appointments"
                  className="flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-300"
                >
                  View all <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              {initialLoading ? (
                <div className="flex flex-col divide-y divide-sand-100 dark:divide-white/10">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between py-4">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="flex flex-col gap-1.5">
                          <Skeleton className="h-3 w-32" />
                          <Skeleton className="h-2.5 w-20" />
                        </div>
                      </div>
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </div>
                  ))}
                </div>
              ) : history.length === 0 ? (
                <EmptyState
                  icon={<CalendarClock className="h-9 w-9" />}
                  title="No appointments yet"
                  description="Book your first consultation to see it appear here."
                  action={
                    <Link href="/dashboard/doctors">
                      <Button size="sm">Browse doctors</Button>
                    </Link>
                  }
                />
              ) : (
                <div className="flex flex-col divide-y divide-sand-100 dark:divide-white/10">
                  {history.slice(0, 5).map((appt) => (
                    <AppointmentRow key={appt._id} appointment={appt} />
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        {/* Right: next appointment + quick actions */}
        <div className="flex flex-col gap-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-br from-teal-700 to-teal-900 px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-200">Next appointment</p>
              </div>
              <div className="p-5">
                {initialLoading ? (
                  <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-40" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                ) : nextAppointment ? (
                  <div className="flex flex-col gap-3">
                    <div>
                      <p className="text-sm font-bold text-ink dark:text-sand-50">{nextAppointment.name}</p>
                      <Badge tone="warning">{normalizeStatus(nextAppointment.status)}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-ink/55 dark:text-sand-50/55">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {nextAppointment.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {nextAppointment.time}
                      </span>
                    </div>
                    <Link href="/dashboard/appointments">
                      <Button variant="ghost" size="sm" fullWidth>
                        View details
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col items-start gap-2.5">
                    <p className="text-sm text-ink/55 dark:text-sand-50/55">
                      Nothing scheduled yet. Book a consultation to see it here.
                    </p>
                    <Link href="/dashboard/doctors">
                      <Button size="sm">Book now</Button>
                    </Link>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.4 }}>
            <Card className="p-2">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-ink/40 dark:text-sand-50/40">
                Quick actions
              </p>
              <div className="flex flex-col">
                {quickLinks.map(({ href, label, desc, icon: Icon }) => (
                  <Link key={href} href={href}>
                    <div className="group flex items-center justify-between rounded px-3 py-2.5 transition-colors hover:bg-sand-100 dark:hover:bg-white/5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-teal-50 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink dark:text-sand-50">{label}</p>
                          <p className="text-[11px] text-ink/45 dark:text-sand-50/45">{desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-ink/25 transition-transform group-hover:translate-x-1 dark:text-sand-50/25" />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
            <Card className="bg-coral-50 p-5 dark:bg-coral-400/5">
              <p className="text-xs font-semibold text-coral-600 dark:text-coral-300">Need urgent care?</p>
              <p className="mt-1 text-xs text-ink/55 dark:text-sand-50/55">
                Browse same-day slots from doctors available right now.
              </p>
              <Link href="/dashboard/doctors" className="mt-3 inline-block text-xs font-bold text-coral-500 hover:text-coral-600">
                Book now →
              </Link>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
