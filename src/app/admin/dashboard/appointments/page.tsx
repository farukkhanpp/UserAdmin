"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Check, X, CalendarCheck2, RefreshCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { acceptAppointment, cancelAppointment, fetchAdminAppointmentList } from "@/redux/slices/adminSlice";
import { Card, EmptyState } from "@/components/ui/Card";
import { Skeleton, Badge } from "@/components/ui/Loader";
import Button from "@/components/ui/Button";
import { normalizeStatus } from "@/utils/normalizeStatus";

const toneMap: Record<string, "success" | "warning" | "danger" | "neutral" | "info"> = {
  accepted: "success",
  pending: "warning",
  cancelled: "danger",
  completed: "info",
};

const tabs = ["pending", "accepted", "cancelled", "all"] as const;

export default function AdminAppointmentsPage() {
  const dispatch = useAppDispatch();
  const { appointments, loading } = useAppSelector((s) => s.admin);
  const [tab, setTab] = useState<(typeof tabs)[number]>("pending");
  const [actingId, setActingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchAdminAppointmentList())
      .unwrap()
      .catch((err: any) => toast.error(err || "Could not load appointments"));
  }, [dispatch]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await dispatch(fetchAdminAppointmentList()).unwrap();
      toast.success("Appointment list refreshed");
    } catch (err: any) {
      toast.error(err || "Could not load appointments");
    } finally {
      setRefreshing(false);
    }
  }

  const visible =
    tab === "all" ? appointments : appointments.filter((a) => normalizeStatus(a.status) === tab);

  async function handleAccept(id: string) {
    setActingId(id);
    try {
      await dispatch(acceptAppointment(id)).unwrap();
      toast.success("Appointment accepted — confirmation email sent to the patient");
    } catch (err: any) {
      toast.error(err || "Could not accept appointment");
    } finally {
      setActingId(null);
    }
  }

  async function handleCancel(id: string) {
    if (!confirm("Cancel this appointment?")) return;
    setActingId(id);
    try {
      await dispatch(cancelAppointment(id)).unwrap();
      toast.success("Appointment cancelled");
    } catch (err: any) {
      toast.error(err || "Could not cancel appointment");
    } finally {
      setActingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">Appointment requests</h2>
          <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">
            Accepting a request sends the patient a confirmation email automatically.
          </p>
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
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
              tab === t ? "bg-teal-700 text-white" : "border border-sand-200 dark:border-white/10 bg-white dark:bg-white/5 text-ink/50 dark:text-sand-50/50 hover:border-teal-200"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState icon={<CalendarCheck2 className="h-9 w-9" />} title="No appointments here" />
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((appt) => {
            const status = normalizeStatus(appt.status);
            return (
              <Card key={appt._id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-ink dark:text-sand-50">{appt.name}</p>
                    <Badge tone={toneMap[status] || "neutral"}>{status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-ink/50 dark:text-sand-50/50">
                    {appt.date} at {appt.time}
                  </p>
                </div>

                {status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      icon={<Check className="h-3.5 w-3.5" />}
                      loading={actingId === appt._id}
                      onClick={() => handleAccept(appt._id)}
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      icon={<X className="h-3.5 w-3.5" />}
                      onClick={() => handleCancel(appt._id)}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
