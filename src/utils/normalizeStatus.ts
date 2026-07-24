export type NormalizedStatus = "pending" | "accepted" | "cancelled" | "completed";

/**
 * Backends spell/name statuses differently (reject vs cancel vs cancelled vs
 * canceled, confirm vs accept, done vs complete). This maps whatever comes
 * back to the 4 statuses the UI renders, so filters/badges/counts stay
 * correct no matter which word the API uses.
 */
export function normalizeStatus(raw?: string | null): NormalizedStatus {
  const s = (raw || "").toString().trim().toLowerCase();

  if (!s || s === "pending" || s === "requested" || s === "new") return "pending";

  if (
    s === "accepted" ||
    s === "accept" ||
    s === "confirmed" ||
    s === "confirm" ||
    s === "approved" ||
    s === "approve"
  )
    return "accepted";

  if (
    s === "cancelled" ||
    s === "canceled" ||
    s === "cancel" ||
    s === "rejected" ||
    s === "reject" ||
    s === "declined" ||
    s === "decline"
  )
    return "cancelled";

  if (s === "completed" || s === "complete" || s === "done" || s === "finished") return "completed";

  return "pending";
}
