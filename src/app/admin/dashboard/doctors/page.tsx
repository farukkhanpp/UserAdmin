"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Pencil, Stethoscope, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { deleteDoctor, fetchAdminDoctorList } from "@/redux/slices/adminSlice";
import { Card, EmptyState } from "@/components/ui/Card";
import { Skeleton, Badge } from "@/components/ui/Loader";
import DoctorEditModal from "@/components/admin/DoctorEditModal";
import { Doctor } from "@/types/doctor.types";

export default function AdminDoctorsPage() {
  const dispatch = useAppDispatch();
  const { doctors, loading } = useAppSelector((s) => s.admin);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    dispatch(fetchAdminDoctorList());
  }, [dispatch]);

  async function handleDelete(id: string) {
    if (!confirm("Remove this doctor from the platform?")) return;
    try {
      await dispatch(deleteDoctor(id)).unwrap();
      toast.success("Doctor removed");
    } catch (err: any) {
      toast.error(err || "Could not delete doctor");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">Doctors</h2>
        <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">Manage every doctor registered on the platform.</p>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <EmptyState icon={<Stethoscope className="h-9 w-9" />} title="No doctors yet" />
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-sand-100 dark:border-white/10 text-xs font-semibold uppercase tracking-wide text-ink/40 dark:text-sand-50/40">
                <th className="px-5 py-3.5">Doctor</th>
                <th className="px-5 py-3.5">Specialization</th>
                <th className="px-5 py-3.5">Experience</th>
                <th className="px-5 py-3.5">Fee</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc._id} className="border-b border-sand-50 last:border-0 hover:bg-sand-50/60 dark:border-white/5 dark:hover:bg-white/5">
                  <td className="flex items-center gap-3 px-5 py-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700">
                      {doc.name?.charAt(0)?.toUpperCase()}
                    </span>
                    <span className="font-semibold text-ink dark:text-sand-50">Dr. {doc.name}</span>
                  </td>
                  <td className="px-5 py-3.5 text-ink/60 dark:text-sand-50/60">{doc.specialization || "—"}</td>
                  <td className="px-5 py-3.5 text-ink/60 dark:text-sand-50/60">
                    {typeof doc.experience === "number" ? `${doc.experience} yrs` : "—"}
                  </td>
                  <td className="px-5 py-3.5 text-ink/60 dark:text-sand-50/60">
                    {typeof doc.fee === "number" ? `₹${doc.fee}` : "—"}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge tone={doc.available !== false ? "success" : "neutral"}>
                      {doc.available !== false ? "Available" : "Unavailable"}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setEditingDoctor(doc)}
                        className="rounded p-1.5 text-ink/40 dark:text-sand-50/40 hover:bg-sand-100 dark:hover:bg-white/5 hover:text-ink dark:hover:text-sand-50"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(doc._id)}
                        className="rounded p-1.5 text-ink/40 dark:text-sand-50/40 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <DoctorEditModal doctor={editingDoctor} onClose={() => setEditingDoctor(null)} />
    </div>
  );
}
