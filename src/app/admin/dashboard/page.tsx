"use client";

import { useEffect } from "react";
import { Stethoscope, Building2, CalendarCheck2, Hourglass } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchAdminDoctorList, fetchAdminAppointmentList } from "@/redux/slices/adminSlice";
import { fetchDepartments } from "@/redux/slices/departmentSlice";
import { StatCard, Card, EmptyState } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Loader";

export default function AdminOverviewPage() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const { doctors, appointments, loading } = useAppSelector((s) => s.admin);
  const { list: departments } = useAppSelector((s) => s.department);

  useEffect(() => {
    dispatch(fetchAdminDoctorList());
    dispatch(fetchAdminAppointmentList());
    dispatch(fetchDepartments());
  }, [dispatch]);

  const pending = appointments.filter((a) => (a.status || "pending") === "pending");

  return (
    <div className="flex flex-col gap-8">
      <Card className="bg-teal-800 p-7 text-sand-50">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-200">Admin console</p>
        <h2 className="mt-2 font-display text-2xl font-bold">
          Welcome, {user?.first_name || "Admin"}
        </h2>
        <p className="mt-2 max-w-lg text-sm text-teal-100/80">
          Manage departments, doctors, and appointment requests from one place.
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Departments" value={departments.length} icon={<Building2 className="h-5 w-5" />} />
        <StatCard label="Doctors" value={doctors.length} icon={<Stethoscope className="h-5 w-5" />} />
        <StatCard
          label="Appointments"
          value={appointments.length}
          icon={<CalendarCheck2 className="h-5 w-5" />}
          accent="coral"
        />
        <StatCard label="Pending approval" value={pending.length} icon={<Hourglass className="h-5 w-5" />} />
      </div>

      <Card className="p-6">
        <h3 className="mb-4 font-display text-base font-bold text-ink dark:text-sand-50">Pending appointment requests</h3>
        {loading ? (
          <p className="py-8 text-center text-sm text-ink/40 dark:text-sand-50/40">Loading...</p>
        ) : pending.length === 0 ? (
          <EmptyState title="All caught up" description="There are no pending requests right now." />
        ) : (
          <div className="flex flex-col divide-y divide-sand-100 dark:divide-white/10">
            {pending.slice(0, 6).map((appt) => (
              <div key={appt._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-semibold text-ink dark:text-sand-50">{appt.name}</p>
                  <p className="text-xs text-ink/45 dark:text-sand-50/45">
                    {appt.date} at {appt.time}
                  </p>
                </div>
                <Badge tone="warning">pending</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
