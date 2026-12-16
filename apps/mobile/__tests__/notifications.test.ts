import { effectiveReminderTime, isWithinQuietHours } from '@/features/notifications/schedule';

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
