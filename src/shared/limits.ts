import type { RateLimitTone, RateLimits } from './types';

export function getRateLimitTone(limits: RateLimits | null): RateLimitTone {
  if (!limits) {
    return 'normal';
  }

  if (limits.perDayRemaining <= 0 || limits.perMinuteRemaining <= 0) {
    return 'exhausted';
  }

  const remainingRatio = limits.perDayTotal === 0 ? 0 : limits.perDayRemaining / limits.perDayTotal;
  return remainingRatio <= 0.2 || limits.perDayRemaining <= 5 ? 'warning' : 'normal';
}

export function formatUsageBadge(limits: RateLimits | null): string {
  if (!limits) {
    return 'Loading...';
  }

  const usedToday = Math.max(limits.perDayTotal - limits.perDayRemaining, 0);
  return `${usedToday}/${limits.perDayTotal} today`;
}
