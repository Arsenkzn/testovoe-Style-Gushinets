import { describe, expect, it } from 'vitest';

import { formatUsageBadge, getRateLimitTone } from '../src/shared/limits';

describe('rate limit helpers', () => {
  it('formats the usage badge as used over total for the day', () => {
    expect(
      formatUsageBadge({
        perMinuteRemaining: 9,
        perMinuteTotal: 10,
        perDayRemaining: 3,
        perDayTotal: 50,
      }),
    ).toBe('47/50 today');
  });

  it('returns warning when daily quota is almost exhausted', () => {
    expect(
      getRateLimitTone({
        perMinuteRemaining: 5,
        perMinuteTotal: 10,
        perDayRemaining: 5,
        perDayTotal: 50,
      }),
    ).toBe('warning');
  });

  it('returns exhausted when no quota is left', () => {
    expect(
      getRateLimitTone({
        perMinuteRemaining: 0,
        perMinuteTotal: 10,
        perDayRemaining: 0,
        perDayTotal: 50,
      }),
    ).toBe('exhausted');
  });
});
