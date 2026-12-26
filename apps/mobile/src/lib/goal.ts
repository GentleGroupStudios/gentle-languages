/**
 * Daily-goal ring: the ring fills up to 100 % and stays full when the learner did more than the goal; the centre shows
 * "6/10" while in progress and a check mark with the minutes once reached (never "44/10").
 */
export function dailyGoalView(minutesToday: number, targetMinutes: number, completed = false) {
  const minutes = Math.max(0, Math.round(minutesToday));
  const target = Math.max(0, Math.round(targetMinutes));
  const reached = completed || (target > 0 && minutes >= target);
  const ratio = target > 0 ? Math.min(1, minutes / target) : reached ? 1 : 0;
  return { minutes, target, reached, ratio, remaining: Math.max(0, target - minutes), fraction: `${Math.min(minutes, target)}/${target}` };
}
