import { CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Loader";
import { Appointment, Doctor } from "@/types/doctor.types";
import { normalizeStatus } from "@/utils/normalizeStatus";

const toneMap: Record<string, "success" | "warning" | "danger" | "neutral" | "info"> = {
  accepted: "success",
  pending: "warning",
  cancelled: "danger",
  completed: "info",
};

export default function AppointmentRow({ appointment }: { appointment: Appointment }) {
  const doctor = appointment.doctorId as Doctor;
  const doctorName = typeof doctor === "object" ? doctor?.name : "Doctor";
  const status = normalizeStatus(appointment.status);

  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700">
          {(doctorName || appointment.name || "D").charAt(0).toUpperCase()}
        </span>
        <div>
          <p className="text-sm font-semibold text-ink dark:text-sand-50">{doctorName || "Doctor appointment"}</p>
          <p className="text-xs text-ink/45 dark:text-sand-50/45">Booked for {appointment.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-xs text-ink/50 dark:text-sand-50/50">
          <CalendarDays className="h-3.5 w-3.5" />
          {appointment.date}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink/50 dark:text-sand-50/50">
          <Clock className="h-3.5 w-3.5" />
          {appointment.time}
        </div>
        <Badge tone={toneMap[status] || "neutral"}>{status}</Badge>
      </div>
    </div>
  );
}
