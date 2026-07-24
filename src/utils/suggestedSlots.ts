const COMMON_TIMES = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "13:00", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
];

/**
 * When the backend doesn't return any slots for a doctor/date, we still
 * want the picker to feel alive — so we deterministically pick a spread
 * of common clinic times, seeded by doctorId + date (same pair always
 * gets the same suggestions).
 */
export function getSuggestedSlots(seedKey: string, count = 6): string[] {
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash << 5) - hash + seedKey.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);

  const pool = [...COMMON_TIMES];
  const picked: string[] = [];
  let cursor = seed;
  while (picked.length < Math.min(count, pool.length) && pool.length > 0) {
    cursor = (cursor * 9301 + 49297) % 233280;
    const idx = cursor % pool.length;
    picked.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return picked.sort();
}
