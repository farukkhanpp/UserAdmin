const memoryCache = new Map<string, string>();
const STORAGE_KEY = "mc_place_label_cache";

function cacheKey(lat: number, lng: number) {
  // Round to ~11m precision — plenty for a neighbourhood label, and keeps
  // nearby doctors sharing one cached lookup instead of hammering the API.
  return `${lat.toFixed(4)},${lng.toFixed(4)}`;
}

function loadStoredCache(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistToStorage(key: string, label: string) {
  try {
    const store = loadStoredCache();
    store[key] = label;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // storage full/unavailable — memory cache still covers this session
  }
}

/**
 * Turns coordinates into a short, human place name (e.g. "Salt Lake,
 * Kolkata") using OpenStreetMap's free Nominatim reverse-geocoding API.
 * Results are cached (memory + localStorage) so the same spot is never
 * looked up twice, keeping us well within Nominatim's usage policy.
 */
export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  const key = cacheKey(lat, lng);

  if (memoryCache.has(key)) return memoryCache.get(key)!;

  const stored = loadStoredCache()[key];
  if (stored) {
    memoryCache.set(key, stored);
    return stored;
  }

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=15&addressdetails=1`,
      { headers: { Accept: "application/json" } }
    );
    if (!res.ok) throw new Error("reverse geocode failed");
    const data = await res.json();
    const a = data?.address || {};

    const primary = a.suburb || a.neighbourhood || a.quarter || a.road || a.village || a.town;
    const secondary = a.city || a.state_district || a.county || a.state;
    const label = [primary, secondary].filter(Boolean).join(", ") || data?.display_name?.split(",").slice(0, 2).join(",").trim();

    const finalLabel = label || `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
    memoryCache.set(key, finalLabel);
    persistToStorage(key, finalLabel);
    return finalLabel;
  } catch {
    const fallback = `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
    return fallback;
  }
}
