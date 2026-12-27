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

/**
 * The next `count` reminder moments at hour:minute local time, one per day. Today is included only while its time is
 * still ahead and the learner has not reached today's goal yet (no nagging after the work is done).
 */
export function upcomingReminderDates(now: Date, hour: number, minute: number, doneToday: boolean, count = 14): Date[] {
  const out: Date[] = [];
  for (let i = 0; out.length < count && i <= count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hour, minute, 0, 0);
    if (i === 0 && (doneToday || d.getTime() <= now.getTime())) continue;
    out.push(d);
  }
  return out;
}
