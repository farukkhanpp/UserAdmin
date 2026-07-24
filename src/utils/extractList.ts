/**
 * Backend APIs wrap list responses differently (data, appointments, doctors,
 * departments, result, results, list, or a raw array) — and sometimes wrap
 * twice (e.g. { data: { appointments: [...] } }). This tries every common
 * shape, one level deep and then two, so a list screen doesn't end up
 * silently empty just because the wrapper key name differs from what we
 * guessed.
 */
const LIST_KEYS = [
  "data",
  "appointments",
  "doctors",
  "departments",
  "history",
  "centers",
  "slots",
  "result",
  "results",
  "list",
  "items",
];

export function extractList<T = any>(payload: any): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (!payload || typeof payload !== "object") return [];

  // depth 1
  for (const key of LIST_KEYS) {
    const val = payload[key];
    if (Array.isArray(val)) return val as T[];
  }

  // depth 2 (e.g. payload.data.appointments)
  for (const key of LIST_KEYS) {
    const val = payload[key];
    if (val && typeof val === "object" && !Array.isArray(val)) {
      for (const innerKey of LIST_KEYS) {
        const inner = val[innerKey];
        if (Array.isArray(inner)) return inner as T[];
      }
    }
  }

  return [];
}
