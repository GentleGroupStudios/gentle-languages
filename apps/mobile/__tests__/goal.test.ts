import { dailyGoalView } from '@/lib/goal';

describe('dailyGoalView', () => {
  it('shows progress while the goal is open', () => {
    expect(dailyGoalView(6, 10)).toEqual({ minutes: 6, target: 10, reached: false, ratio: 0.6, remaining: 4, fraction: '6/10' });
  });
  it('caps the ring at 100 % and never shows more than the goal as a fraction', () => {
    const v = dailyGoalView(44, 10);
    expect(v.ratio).toBe(1);
    expect(v.reached).toBe(true);
    expect(v.remaining).toBe(0);
    expect(v.fraction).toBe('10/10');
    expect(v.minutes).toBe(44);
  });
  it('trusts the server flag and handles a zero goal', () => {
    expect(dailyGoalView(3, 10, true).reached).toBe(true);
    expect(dailyGoalView(0, 0).ratio).toBe(0);
  });
});
