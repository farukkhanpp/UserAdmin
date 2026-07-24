"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { deleteDepartment, fetchDepartments } from "@/redux/slices/departmentSlice";
import { Card, EmptyState } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Loader";
import Button from "@/components/ui/Button";
import DepartmentFormModal from "@/components/admin/DepartmentFormModal";
import { Department } from "@/types/doctor.types";

export default function DepartmentsPage() {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((s) => s.department);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(dept: Department) {
    setEditing(dept);
    setModalOpen(true);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this department? This cannot be undone.")) return;
    try {
      await dispatch(deleteDepartment(id)).unwrap();
      toast.success("Department deleted");
    } catch (err: any) {
      toast.error(err || "Could not delete department");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">Departments</h2>
          <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">Organize doctors into specialties.</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={openCreate}>
          New department
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      ) : list.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-9 w-9" />}
          title="No departments yet"
          description="Create your first department to start assigning doctors."
          action={<Button size="sm" onClick={openCreate}>Create department</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((dept) => (
            <Card key={dept._id} className="flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded bg-teal-50 text-teal-600">
                  <Building2 className="h-5 w-5" />
                </span>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(dept)} className="rounded p-1.5 text-ink/40 dark:text-sand-50/40 hover:bg-sand-100 dark:hover:bg-white/5 hover:text-ink dark:hover:text-sand-50">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(dept._id)}
                    className="rounded p-1.5 text-ink/40 dark:text-sand-50/40 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-ink dark:text-sand-50">{dept.name}</p>
                {dept.description && <p className="mt-1 text-xs text-ink/50 dark:text-sand-50/50">{dept.description}</p>}
              </div>
            </Card>
          ))}
        </div>
      )}

      <DepartmentFormModal open={modalOpen} onClose={() => setModalOpen(false)} editing={editing} />
    </div>
  );
}
