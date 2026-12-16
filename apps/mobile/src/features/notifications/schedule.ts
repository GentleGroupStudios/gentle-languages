/** Pure helpers for reminder scheduling (unit-tested). */
export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map((x) => parseInt(x, 10));
  return ((h || 0) % 24) * 60 + ((m || 0) % 60);
};
export const fromMinutes = (min: number) => ({ hour: Math.floor((((min % 1440) + 1440) % 1440) / 60), minute: (((min % 1440) + 1440) % 1440) % 60 });

/** Quiet hours may wrap midnight (22:00–07:00). */
export function isWithinQuietHours(time: string, start: string | null, end: string | null): boolean {
  if (!start || !end) return false;
  const t = toMinutes(time);
  const s = toMinutes(start);
  const e = toMinutes(end);
  if (s === e) return false;
  return s < e ? t >= s && t < e : t >= s || t < e;
}

/** Reminder time honouring quiet hours: a reminder inside quiet hours moves to the end of the quiet period. */
export function effectiveReminderTime(reminder: string, quietStart: string | null, quietEnd: string | null): { hour: number; minute: number } {
  if (isWithinQuietHours(reminder, quietStart, quietEnd) && quietEnd) return fromMinutes(toMinutes(quietEnd));
  return fromMinutes(toMinutes(reminder));
}
