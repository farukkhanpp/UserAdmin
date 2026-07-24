"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { MapPin, Phone, Stethoscope, Building2, Crosshair, LocateFixed, RefreshCw, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchNearbyDiagnostics } from "@/redux/slices/appointmentSlice";
import { fetchDoctorList } from "@/redux/slices/doctorSlice";
import { useGeolocation } from "@/hooks/useGeolocation";
import { getDoctorLocation } from "@/utils/doctorLocation";
import { usePlaceLabels } from "@/hooks/usePlaceLabels";
import { haversineDistanceKm } from "@/utils/geo";
import { Card, EmptyState } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Loader";
import type { HighlightedPlace } from "@/components/dashboard/NearbyMap";

const NearbyMap = dynamic(() => import("@/components/dashboard/NearbyMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-[460px] w-full" />,
});

type Tab = "centers" | "doctors";
const SEARCH_RADIUS_KM = 5;

export default function NearbyDiagnosticsPage() {
  const dispatch = useAppDispatch();
  const { coords, permissionDenied, loading: locating } = useGeolocation();
  const { diagnostics, loading } = useAppSelector((s) => s.appointment);
  const { list: doctorList, loading: doctorsLoading } = useAppSelector((s) => s.doctor);

  const [tab, setTab] = useState<Tab>("centers");
  const [focusTarget, setFocusTarget] = useState<{ lat: number; lng: number } | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState<HighlightedPlace | null>(null);
  const [searchPosition, setSearchPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  function handleMapClick(lat: number, lng: number) {
    if (tab !== "doctors") return;
    setSearchPosition({ lat, lng });
    setHighlighted(null);
  }

  useEffect(() => {
    if (!locating) {
      dispatch(fetchNearbyDiagnostics(coords))
        .unwrap()
        .catch((err: any) => toast.error(err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locating]);

  useEffect(() => {
    dispatch(fetchDoctorList())
      .unwrap()
      .catch((err: any) => toast.error(err || "Could not load doctors"));
  }, [dispatch]);

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await Promise.all([
        dispatch(fetchNearbyDiagnostics(coords)).unwrap(),
        dispatch(fetchDoctorList()).unwrap(),
      ]);
      toast.success("Refreshed");
    } catch (err: any) {
      toast.error(err || "Could not refresh");
    } finally {
      setRefreshing(false);
    }
  }

  const doctorMarkers = useMemo(
    () =>
      doctorList.map((d) => {
        const pos = getDoctorLocation(d._id);
        return {
          id: d._id,
          name: d.name,
          specialization: d.specialization,
          lat: pos.lat,
          lng: pos.lng,
        };
      }),
    [doctorList]
  );

  // Real place names (e.g. "Salt Lake, Kolkata") for each doctor's pinned
  // location, resolved from their coordinates — replaces showing the
  // doctor's own name where a location name belongs.
  const placeLabels = usePlaceLabels(doctorMarkers);

  const mapDoctorMarkers = useMemo(
    () => doctorMarkers.map((d) => ({ ...d, placeLabel: placeLabels[d.id] || "Locating..." })),
    [doctorMarkers, placeLabels]
  );

  const nearbyDoctors = useMemo(() => {
    if (!searchPosition) return null;
    return doctorMarkers
      .map((d) => ({ ...d, distanceKm: haversineDistanceKm(searchPosition, { lat: d.lat, lng: d.lng }) }))
      .filter((d) => d.distanceKm <= SEARCH_RADIUS_KM)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [searchPosition, doctorMarkers]);

  function focusOn(id: string, lat: number, lng: number, label: string, sublabel?: string) {
    setActiveId(id);
    setFocusTarget({ lat, lng });
    setHighlighted({ lat, lng, label, sublabel });
  }

  function clearSearch() {
    setSearchPosition(null);
  }

  function handleLocateMe() {
    setFocusTarget({ ...coords });
    toast.success("Centered on your location");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-ink dark:text-sand-50">Nearby diagnostics</h2>
          <p className="mt-1 text-sm text-ink/50 dark:text-sand-50/50">
            {permissionDenied
              ? "Location access was denied - showing results around Kolkata instead."
              : "Diagnostic centers and doctors around your current location."}
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex shrink-0 items-center gap-1.5 rounded border border-sand-200 px-3 py-1.5 text-xs font-semibold text-ink/60 transition-colors hover:border-teal-300 hover:text-teal-600 disabled:opacity-50 dark:border-white/10 dark:text-sand-50/60 dark:hover:border-teal-400/50 dark:hover:text-sand-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </motion.button>
      </div>

      {tab === "doctors" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-dashed border-teal-200 bg-teal-50/60 px-4 py-2.5 text-xs font-medium text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/5 dark:text-teal-300">
          <span className="flex items-center gap-2">
            <Crosshair className="h-4 w-4 shrink-0" />
            Click a spot on the map to find doctors within {SEARCH_RADIUS_KM} km of it.
          </span>
          {searchPosition && (
            <button
              onClick={clearSearch}
              className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-700 shadow-sm hover:bg-teal-50 dark:bg-white/10 dark:text-teal-200"
            >
              <X className="h-3 w-3" /> Clear search
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        <Card className="relative overflow-hidden p-0">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[1000] flex justify-center px-3 pt-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={highlighted ? highlighted.label : "default"}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-auto flex max-w-[90%] items-center gap-2.5 rounded-full bg-white/95 px-4 py-2 shadow-card backdrop-blur dark:bg-ink/90"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-500 text-white">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold leading-tight text-ink dark:text-sand-50">
                    {highlighted ? highlighted.label : "Your area"}
                  </p>
                  <p className="truncate text-[10.5px] text-ink/45 dark:text-sand-50/45">
                    {highlighted?.sublabel ||
                      `${(highlighted ? highlighted.lat : coords.lat).toFixed(4)}, ${(highlighted ? highlighted.lng : coords.lng).toFixed(4)}`}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={handleLocateMe}
            title="Center on my location"
            className="absolute bottom-3 right-3 z-[1000] flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal-700 shadow-card transition-transform hover:scale-105 dark:bg-ink dark:text-teal-300"
          >
            <LocateFixed className="h-4 w-4" />
          </button>

          {locating ? (
            <Skeleton className="h-[460px] w-full" />
          ) : (
            <NearbyMap
              center={coords}
              diagnostics={diagnostics}
              doctors={mapDoctorMarkers}
              focusTarget={focusTarget}
              onMapClick={handleMapClick}
              searchPosition={searchPosition}
              searchRadiusKm={SEARCH_RADIUS_KM}
              highlighted={highlighted}
            />
          )}
        </Card>

        <Card className="flex max-h-[500px] flex-col p-0">
          <div className="flex border-b border-sand-100 dark:border-white/10 p-2">
            <button
              onClick={() => setTab("centers")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded px-3 py-2 text-xs font-semibold transition-colors ${
                tab === "centers" ? "bg-teal-700 text-white" : "text-ink/50 dark:text-sand-50/50 hover:bg-sand-100 dark:hover:bg-white/5"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              Centers ({diagnostics.length})
            </button>
            <button
              onClick={() => setTab("doctors")}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded px-3 py-2 text-xs font-semibold transition-colors ${
                tab === "doctors" ? "bg-teal-700 text-white" : "text-ink/50 dark:text-sand-50/50 hover:bg-sand-100 dark:hover:bg-white/5"
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Doctors ({doctorMarkers.length})
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {tab === "centers" ? (
              loading ? (
                <div className="flex flex-col gap-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : diagnostics.length === 0 ? (
                <EmptyState
                  icon={<MapPin className="h-8 w-8" />}
                  title="No centers listed"
                  description="We couldn't find diagnostic centers near this location yet."
                />
              ) : (
                <div className="flex flex-col gap-2">
                  {diagnostics.map((center, i) => (
                    <motion.button
                      key={center._id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => focusOn(center._id, center.latitude, center.longitude, center.name, "Diagnostic center")}
                      className={`w-full rounded border p-3 text-left transition-colors ${
                        activeId === center._id
                          ? "border-teal-400 bg-teal-50 dark:bg-teal-400/10"
                          : "border-sand-100 dark:border-white/10 hover:border-teal-200"
                      }`}
                    >
                      <p className="text-sm font-semibold text-ink dark:text-sand-50">{center.name}</p>
                      {center.address && <p className="mt-0.5 text-xs text-ink/50 dark:text-sand-50/50">{center.address}</p>}
                      <div className="mt-2 flex items-center justify-between">
                        {typeof center.distanceKm === "number" ? (
                          <span className="text-[11px] font-semibold text-teal-600">
                            {center.distanceKm.toFixed(1)} km away
                          </span>
                        ) : (
                          <span />
                        )}
                        {center.phone && (
                          <span className="flex items-center gap-1 text-[11px] text-ink/45 dark:text-sand-50/45">
                            <Phone className="h-3 w-3" /> {center.phone}
                          </span>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              )
            ) : doctorsLoading ? (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : (nearbyDoctors ?? doctorMarkers).length === 0 ? (
              <EmptyState
                icon={<Stethoscope className="h-8 w-8" />}
                title={searchPosition ? `Nothing within ${SEARCH_RADIUS_KM} km` : "No doctors found"}
                description={searchPosition ? "Try clicking a different spot on the map." : undefined}
              />
            ) : (
              <div className="flex flex-col gap-2">
                {(nearbyDoctors ?? doctorMarkers).map((doc, i) => {
                  const place = placeLabels[doc.id];
                  return (
                    <motion.button
                      key={doc.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() =>
                        focusOn(doc.id, doc.lat, doc.lng, place || "Locating...", `Dr. ${doc.name}`)
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded border p-3 text-left transition-colors ${
                        activeId === doc.id ? "border-teal-400 bg-teal-50 dark:bg-teal-400/10" : "border-sand-100 dark:border-white/10 hover:border-teal-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                          <MapPin className="h-6 w-6" />
                        </span>
                        <div>
                          {place ? (
                            <p className="text-sm font-semibold text-ink dark:text-sand-50">{place}</p>
                          ) : (
                            <span className="mb-1 inline-block h-3.5 w-28 animate-pulse rounded bg-sand-200 dark:bg-white/10" />
                          )}
                          <p className="text-xs text-ink/50 dark:text-sand-50/50">
                            Dr. {doc.name}
                            {doc.specialization ? ` - ${doc.specialization}` : ""}
                          </p>
                        </div>
                      </div>
                      {"distanceKm" in doc && (
                        <span className="shrink-0 text-[11px] font-semibold text-coral-500">
                          {(doc as any).distanceKm.toFixed(1)} km
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
