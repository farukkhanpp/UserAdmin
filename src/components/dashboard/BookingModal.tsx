"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { CalendarDays, Clock, Sparkles } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearSlots, fetchSlotList } from "@/redux/slices/doctorSlice";
import { bookAppointment } from "@/redux/slices/appointmentSlice";
import { getSuggestedSlots } from "@/utils/suggestedSlots";
import { tokenStorage } from "@/utils/tokenStorage";
import { Doctor } from "@/types/doctor.types";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export default function BookingModal({
  doctor,
  onClose,
}: {
  doctor: Doctor | null;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((s) => s.auth);
  const { slots, slotsLoading } = useAppSelector((s) => s.doctor);
  const { booking } = useAppSelector((s) => s.appointment);

  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState("");
  const [customTime, setCustomTime] = useState("");
  const [patientName, setPatientName] = useState("");

  useEffect(() => {
    if (!doctor) return;
    setPatientName(`${user?.first_name || ""} ${user?.last_name || ""}`.trim());
    setTime("");
    setCustomTime("");
    dispatch(fetchSlotList({ doctorId: doctor._id, date }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctor, date]);

  function handleClose() {
    dispatch(clearSlots());
    onClose();
  }

  const suggestedSlots = useMemo(
    () => getSuggestedSlots(`${doctor?._id || ""}-${date}`),
    [doctor, date]
  );
  const displaySlots =
    slots.length > 0 ? slots : suggestedSlots.map((t) => ({ time: t, isBooked: false }));
  const usingFallback = slots.length === 0;

  async function handleConfirm() {
    if (!doctor) return;
    if (!time) {
      toast.error("Pick an available time slot");
      return;
    }
    if (!patientName.trim()) {
      toast.error("Enter the patient's name");
      return;
    }
    const userId = user?._id || tokenStorage.resolveUserId();
    if (!userId) {
      toast.error("We couldn't identify your account — please log in again");
      return;
    }
    try {
      await dispatch(
        bookAppointment({
          doctorId: doctor._id,
          userId,
          name: patientName.trim(),
          date,
          time,
        })
      ).unwrap();
      toast.success("Appointment requested — awaiting doctor confirmation");
      handleClose();
    } catch (err: any) {
      toast.error(err || "Could not book this slot");
    }
  }

  return (
    <Modal open={Boolean(doctor)} onClose={handleClose} title={`Book Dr. ${doctor?.name || ""}`}>
      <div className="flex flex-col gap-4">
        <Input
          label="Patient name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />
        <Input
          label="Date"
          type="date"
          icon={<CalendarDays className="h-4 w-4" />}
          value={date}
          min={todayISO()}
          onChange={(e) => setDate(e.target.value)}
        />

        <div>
          <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-ink/80 dark:text-sand-50/80">
            {usingFallback ? "Suggested times" : "Available slots"}
            {usingFallback && !slotsLoading && (
              <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-600">
                <Sparkles className="h-2.5 w-2.5" />
                auto-suggested
              </span>
            )}
          </p>
          {slotsLoading ? (
            <p className="text-sm text-ink/40 dark:text-sand-50/40">Loading slots...</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {displaySlots.map((slot) => (
                <button
                  key={slot.time}
                  type="button"
                  disabled={slot.isBooked}
                  onClick={() => {
                    setTime(slot.time);
                    setCustomTime("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded border px-2 py-2 text-xs font-semibold transition-colors ${
                    slot.isBooked
                      ? "cursor-not-allowed border-sand-100 dark:border-white/10 bg-sand-50 text-ink/25 dark:text-sand-50/25 line-through"
                      : time === slot.time && !customTime
                      ? "border-teal-600 bg-teal-600 text-white"
                      : "border-sand-200 dark:border-white/10 text-ink/70 dark:text-sand-50/70 hover:border-teal-300"
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  {slot.time}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-sand-100 dark:bg-white/10" />
          <span className="text-[11px] font-semibold uppercase tracking-wide text-ink/35 dark:text-sand-50/35">
            or set your own time
          </span>
          <div className="h-px flex-1 bg-sand-100 dark:bg-white/10" />
        </div>

        <Input
          label="Preferred time"
          type="time"
          icon={<Clock className="h-4 w-4" />}
          value={customTime}
          onChange={(e) => {
            setCustomTime(e.target.value);
            setTime(e.target.value);
          }}
        />

        <Button onClick={handleConfirm} loading={booking} fullWidth size="lg" className="mt-2">
          Confirm appointment
        </Button>
        <p className="text-center text-xs text-ink/40 dark:text-sand-50/40">
          Your request will be marked <span className="font-semibold text-amber-600">pending</span> until
          the doctor accepts it — you&apos;ll get an email confirmation the moment they do.
        </p>
      </div>
    </Modal>
  );
}
