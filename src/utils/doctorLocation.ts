import { KOLKATA_COORDS } from "@/hooks/useGeolocation";

/**
 * The backend doctor list doesn't include coordinates, so we derive a
 * stable "random" location per doctor (same doctor always lands on the
 * same spot) scattered around Kolkata.
 */
export function getDoctorLocation(doctorId: string): { lat: number; lng: number } {
  let hash = 0;
  for (let i = 0; i < doctorId.length; i++) {
    hash = (hash << 5) - hash + doctorId.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);

  // Spread roughly within ~6km of central Kolkata
  const angle = (seed % 360) * (Math.PI / 180);
  const distance = 0.01 + ((seed % 1000) / 1000) * 0.05; // ~1km to ~6km in degrees

  return {
    lat: KOLKATA_COORDS.lat + Math.cos(angle) * distance,
    lng: KOLKATA_COORDS.lng + Math.sin(angle) * distance,
  };
}
