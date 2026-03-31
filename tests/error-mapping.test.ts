import { describe, expect, it } from 'vitest';

import { ApiClientError, toErrorShape } from '../src/shared/errors';

describe('error mapping', () => {
  it('preserves rate limit metadata', () => {
    const shape = toErrorShape(new ApiClientError('Rate limit exceeded', 'rate_limit', 429));

    expect(shape).toEqual({
      code: 'rate_limit',
      message: 'Rate limit exceeded',
      status: 429,
    });
  });

  it('falls back to generic for unknown errors', () => {
    const shape = toErrorShape(new Error('Unexpected'));

    expect(shape).toEqual({
      code: 'generic',
      message: 'Unexpected',
    });
  });
});
