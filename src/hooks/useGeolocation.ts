"use client";

import { useEffect, useState } from "react";

// Kolkata, India — used whenever the browser denies/lacks geolocation
export const KOLKATA_COORDS = { lat: 22.5726, lng: 88.3639 };

export function useGeolocation() {
  const [coords, setCoords] = useState(KOLKATA_COORDS);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLoading(false);
      },
      () => {
        setPermissionDenied(true);
        setCoords(KOLKATA_COORDS);
        setLoading(false);
      },
      { timeout: 8000 }
    );
  }, []);

  return { coords, loading, permissionDenied };
}
