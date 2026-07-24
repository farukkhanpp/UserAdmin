"use client";

import { useEffect, useRef, useState } from "react";
import { reverseGeocode } from "@/utils/reverseGeocode";

export interface GeoPoint {
  id: string;
  lat: number;
  lng: number;
}

/**
 * Resolves a human place name for every point, one at a time (Nominatim's
 * usage policy asks for max ~1 request/sec), and reveals labels
 * progressively as they come in rather than blocking on the whole batch.
 */
export function usePlaceLabels(points: GeoPoint[]) {
  const [labels, setLabels] = useState<Record<string, string>>({});
  const resolved = useRef<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;

    async function run() {
      for (const point of points) {
        if (cancelled) return;
        if (resolved.current.has(point.id)) continue;
        resolved.current.add(point.id);

        const label = await reverseGeocode(point.lat, point.lng);
        if (!cancelled) {
          setLabels((prev) => ({ ...prev, [point.id]: label }));
        }
        await new Promise((r) => setTimeout(r, 250));
      }
    }

    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points.map((p) => p.id).join(",")]);

  return labels;
}
