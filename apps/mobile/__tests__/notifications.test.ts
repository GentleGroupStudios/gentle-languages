import { effectiveReminderTime, isWithinQuietHours, upcomingReminderDates } from '@/features/notifications/schedule';

describe('quiet hours', () => {
  it('handles ranges that cross midnight', () => {
    expect(isWithinQuietHours('23:30', '22:00', '07:00')).toBe(true);
    expect(isWithinQuietHours('06:59', '22:00', '07:00')).toBe(true);
    expect(isWithinQuietHours('07:00', '22:00', '07:00')).toBe(false);
    expect(isWithinQuietHours('19:00', '22:00', '07:00')).toBe(false);
  });
  it('handles same-day ranges and missing values', () => {
    expect(isWithinQuietHours('13:00', '12:00', '14:00')).toBe(true);
    expect(isWithinQuietHours('13:00', null, null)).toBe(false);
  });
  it('moves a reminder that falls into quiet hours to their end', () => {
    expect(effectiveReminderTime('23:00', '22:00', '07:00')).toEqual({ hour: 7, minute: 0 });
    expect(effectiveReminderTime('19:15', '22:00', '07:00')).toEqual({ hour: 19, minute: 15 });
  });
});

describe('daily reminder dates', () => {
  const at = (s: string) => new Date(s);
  it('includes today while the time is ahead and the goal is not reached', () => {
    const d = upcomingReminderDates(at('2026-03-10T08:00:00'), 19, 0, false, 3);
    expect(d.map((x) => [x.getDate(), x.getHours(), x.getMinutes()])).toEqual([[10, 19, 0], [11, 19, 0], [12, 19, 0]]);
  });
  it('skips today once the daily goal is reached or the time has passed', () => {
    expect(upcomingReminderDates(at('2026-03-10T08:00:00'), 19, 0, true, 2).map((x) => x.getDate())).toEqual([11, 12]);
    expect(upcomingReminderDates(at('2026-03-10T19:30:00'), 19, 0, false, 2).map((x) => x.getDate())).toEqual([11, 12]);
  });
  it('rolls over month ends', () => {
    expect(upcomingReminderDates(at('2026-01-31T20:00:00'), 7, 30, false, 2).map((x) => [x.getMonth(), x.getDate()])).toEqual([[1, 1], [1, 2]]);
  });
});
