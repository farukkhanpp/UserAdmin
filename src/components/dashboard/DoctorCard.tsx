import { Star, BriefcaseMedical, IndianRupee, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Loader";
import Button from "@/components/ui/Button";
import { Department, Doctor } from "@/types/doctor.types";

export default function DoctorCard({
  doctor,
  onBook,
  onViewLocation,
}: {
  doctor: Doctor;
  onBook: (doctor: Doctor) => void;
  onViewLocation: (doctor: Doctor) => void;
}) {
  const department = doctor.department as Department;
  const departmentName = typeof department === "object" ? department?.name : department;

  return (
    <Card className="group relative flex flex-col gap-4 overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-10px_rgba(14,42,43,0.22)]">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 to-coral-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={
              doctor.photo ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                doctor.name || "Doctor"
              )}&backgroundColor=CFE6E4,9FCCC8&fontFamily=Arial`
            }
            alt={doctor.name}
            className="h-12 w-12 shrink-0 rounded-full bg-teal-50 object-cover ring-2 ring-white dark:ring-white/10"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctor.name || "Doctor")}`;
            }}
          />
          <div>
            <p className="text-sm font-bold text-ink dark:text-sand-50">Dr. {doctor.name}</p>
            <p className="text-xs text-ink/50 dark:text-sand-50/50">{doctor.specialization || departmentName || "General"}</p>
          </div>
        </div>
        {doctor.available !== false && (
          <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulseDot" />
            Available
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {departmentName && <Badge tone="info">{departmentName}</Badge>}
        {typeof doctor.experience === "number" && (
          <Badge tone="neutral">
            <BriefcaseMedical className="mr-1 inline h-3 w-3" />
            {doctor.experience} yrs
          </Badge>
        )}
        {typeof doctor.rating === "number" && (
          <Badge tone="warning">
            <Star className="mr-1 inline h-3 w-3 fill-current" />
            {doctor.rating.toFixed(1)}
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-sand-100 dark:border-white/10 pt-4">
        {typeof doctor.fee === "number" ? (
          <span className="flex items-center text-sm font-bold text-ink dark:text-sand-50">
            <IndianRupee className="h-3.5 w-3.5" />
            {doctor.fee}
          </span>
        ) : (
          <span className="text-xs text-ink/40 dark:text-sand-50/40">Fee on booking</span>
        )}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onViewLocation(doctor)}
            icon={<MapPin className="h-3.5 w-3.5" />}
          >
            Location
          </Button>
          <Button size="sm" onClick={() => onBook(doctor)}>
            Book slot
          </Button>
        </div>
      </div>
    </Card>
  );
}
