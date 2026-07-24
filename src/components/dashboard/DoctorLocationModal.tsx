"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/Loader";
import { getDoctorLocation } from "@/utils/doctorLocation";
import { Doctor } from "@/types/doctor.types";

const DoctorLocationMap = dynamic(() => import("@/components/dashboard/DoctorLocationMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-[320px] w-full" />,
});

export default function DoctorLocationModal({
  doctor,
  onClose,
}: {
  doctor: Doctor | null;
  onClose: () => void;
}) {
  if (!doctor) return null;
  const position = getDoctorLocation(doctor._id);

  return (
    <Modal open={Boolean(doctor)} onClose={onClose} title={`Dr. ${doctor.name}'s chamber`}>
      <div className="flex flex-col gap-3">
        <div className="overflow-hidden rounded border border-sand-200 dark:border-white/10">
          <DoctorLocationMap position={position} label={`Dr. ${doctor.name}`} />
        </div>
        <div className="flex items-start gap-2 text-sm text-ink/60 dark:text-sand-50/60">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" />
          <span>
            {doctor.specialization || "General physician"} — chamber location near Kolkata.
          </span>
        </div>
      </div>
    </Modal>
  );
}
