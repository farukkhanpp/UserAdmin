"use client";

import { FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { createDepartment, fetchDepartments, updateDepartment } from "@/redux/slices/departmentSlice";
import { Department } from "@/types/doctor.types";

export default function DepartmentFormModal({
  open,
  onClose,
  editing,
}: {
  open: boolean;
  onClose: () => void;
  editing: Department | null;
}) {
  const dispatch = useAppDispatch();
  const { saving } = useAppSelector((s) => s.department);
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    if (editing) {
      setForm({ name: editing.name, description: editing.description || "" });
    } else {
      setForm({ name: "", description: "" });
    }
  }, [editing, open]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Department name is required");
      return;
    }
    try {
      if (editing) {
        await dispatch(updateDepartment({ id: editing._id, ...form })).unwrap();
        toast.success("Department updated");
      } else {
        await dispatch(createDepartment(form)).unwrap();
        toast.success("Department created");
      }
      dispatch(fetchDepartments());
      onClose();
    } catch (err: any) {
      toast.error(err || "Something went wrong");
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={editing ? "Edit department" : "New department"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Department name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <Button type="submit" loading={saving} fullWidth size="lg" className="mt-2">
          {editing ? "Save changes" : "Create department"}
        </Button>
      </form>
    </Modal>
  );
}
