"use client";

import { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/redux/hooks";
import { fetchAdminDoctorList, updateDoctor } from "@/redux/slices/adminSlice";
import { Doctor } from "@/types/doctor.types";

export default function DoctorEditModal({
  doctor,
  onClose,
}: {
  doctor: Doctor | null;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({ name: "", specialization: "", experience: "", fee: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (doctor) {
      setForm({
        name: doctor.name || "",
        specialization: doctor.specialization || "",
        experience: doctor.experience?.toString() || "",
        fee: doctor.fee?.toString() || "",
      });
    }
  }, [doctor]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!doctor) return;
    setSaving(true);
    try {
      await dispatch(
        updateDoctor({
          id: doctor._id,
          name: form.name,
          specialization: form.specialization,
          experience: form.experience ? Number(form.experience) : undefined,
          fee: form.fee ? Number(form.fee) : undefined,
        })
      ).unwrap();
      toast.success("Doctor profile updated");
      dispatch(fetchAdminDoctorList());
      onClose();
    } catch (err: any) {
      toast.error(err || "Could not update doctor");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={Boolean(doctor)} onClose={onClose} title="Edit doctor">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input
          label="Specialization"
          value={form.specialization}
          onChange={(e) => setForm({ ...form, specialization: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Experience (years)"
            type="number"
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
          />
          <Input
            label="Consultation fee"
            type="number"
            value={form.fee}
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
          />
        </div>
        <Button type="submit" loading={saving} fullWidth size="lg" className="mt-2">
          Save changes
        </Button>
      </form>
    </Modal>
  );
}
