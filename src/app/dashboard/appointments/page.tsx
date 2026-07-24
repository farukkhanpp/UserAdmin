"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { CalendarClock, RefreshCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchUserHistory } from "@/redux/slices/appointmentSlice";
import { Card, EmptyState } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Loader";
import AppointmentRow from "@/components/dashboard/AppointmentRow";
import { normalizeStatus } from "@/utils/normalizeStatus";

const filters = ["all", "pending", "accepted", "completed", "cancelled"] as const;

export default function AppointmentsPage() {
  const dispatch = useAppDispatch();
  const { history, loading } = useAppSelector((s) => s.appointment);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchUserHistory())
      .unwrap()
      .catch((err: any) => toast.error(err || "Could not load your appointment history"));
  }, [dispatch]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await dispatch(fetchUserHistory()).unwrap();
      toast.success("Appointment history refreshed");
    } catch (err: any) {
      toast.error(err || "Could not load your appointment history");
    } finally {
      setRefreshing(false);
    }
  }

  const visible = filter === "all" ? history : history.filter((a) => normalizeStatus(a.status) === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">My appointments</h2>
          <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">Every visit you&apos;ve booked, past and upcoming.</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-1.5 rounded border border-sand-200 px-3 py-1.5 text-xs font-semibold text-ink/60 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:opacity-50 dark:border-white/10 dark:text-sand-50/60 dark:hover:border-teal-400/50 dark:hover:text-sand-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </motion.button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
              filter === f ? "bg-teal-700 text-white" : "bg-white text-ink/50 dark:text-sand-50/50 dark:bg-white/5 border border-sand-200 dark:border-white/10 hover:border-teal-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <Card className="p-6">
        {loading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            icon={<CalendarClock className="h-9 w-9" />}
            title="Nothing here yet"
            description="Appointments matching this filter will show up here."
          />
        ) : (
          <div className="flex flex-col divide-y divide-sand-100 dark:divide-white/10">
            {visible.map((appt) => (
              <AppointmentRow key={appt._id} appointment={appt} />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
