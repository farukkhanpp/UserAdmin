"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, Stethoscope, RefreshCw } from "lucide-react";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchDoctorList } from "@/redux/slices/doctorSlice";
import Input from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Loader";
import { EmptyState } from "@/components/ui/Card";
import DoctorCard from "@/components/dashboard/DoctorCard";
import BookingModal from "@/components/dashboard/BookingModal";
import DoctorLocationModal from "@/components/dashboard/DoctorLocationModal";
import { useDebounce } from "@/hooks/useDebounce";
import { Doctor } from "@/types/doctor.types";

const PAGE_SIZE = 4;

export default function DoctorsPage() {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((s) => s.doctor);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [locationDoctor, setLocationDoctor] = useState<Doctor | null>(null);
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchDoctorList())
      .unwrap()
      .catch((err: any) => toast.error(err || "Could not load doctors"));
  }, [dispatch]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await dispatch(fetchDoctorList()).unwrap();
      toast.success("Doctor list refreshed");
    } catch (err: any) {
      toast.error(err || "Could not load doctors");
    } finally {
      setRefreshing(false);
    }
  }

  const filtered = useMemo(() => {
    if (!debouncedQuery.trim()) return list;
    const q = debouncedQuery.toLowerCase();
    return list.filter(
      (d) => d.name?.toLowerCase().includes(q) || d.specialization?.toLowerCase().includes(q)
    );
  }, [list, debouncedQuery]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">Find your doctor</h2>
          <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">Search by name or specialization, then pick a slot.</p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search doctors..."
              icon={<Search className="h-4 w-4" />}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-sand-200 text-ink/50 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:opacity-50 dark:border-white/10 dark:text-sand-50/50 dark:hover:border-teal-400/50 dark:hover:text-sand-50"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          </motion.button>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Stethoscope className="h-9 w-9" />}
          title="No doctors found"
          description="Try a different search term, or check back soon for more specialists."
        />
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {paginated.map((doctor, i) => (
                <motion.div
                  key={`${doctor._id || "doc"}-${(currentPage - 1) * PAGE_SIZE + i}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.35 }}
                >
                  <DoctorCard doctor={doctor} onBook={setSelectedDoctor} onViewLocation={setLocationDoctor} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between border-t border-sand-100 dark:border-white/10 pt-5">
            <p className="text-xs text-ink/45 dark:text-sand-50/45">
              {totalPages > 1 ? (
                <>
                  Page <span className="font-semibold text-ink dark:text-sand-50">{currentPage}</span> of {totalPages} ·{" "}
                </>
              ) : null}
              {filtered.length} doctor{filtered.length === 1 ? "" : "s"} total
            </p>
            {totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded border border-sand-200 dark:border-white/10 text-ink/50 dark:text-sand-50/50 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setPage(i + 1)}
                    className={`flex h-8 w-8 items-center justify-center rounded text-xs font-semibold transition-colors ${
                      currentPage === i + 1
                        ? "bg-teal-700 text-white"
                        : "border border-sand-200 dark:border-white/10 text-ink/50 dark:text-sand-50/50 hover:border-teal-300 hover:text-teal-600"
                    }`}
                  >
                    {i + 1}
                  </motion.button>
                ))}
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded border border-sand-200 dark:border-white/10 text-ink/50 dark:text-sand-50/50 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            )}
          </div>
        </>
      )}

      <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
      <DoctorLocationModal doctor={locationDoctor} onClose={() => setLocationDoctor(null)} />
    </div>
  );
}
