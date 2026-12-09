import { describe, expect, it } from 'vitest';
import { HealthResponseSchema } from './health';

describe('HealthResponseSchema', () => {
  it('parses a valid health response', () => {
    const payload = {
      status: 'ok' as const,
      service: 'workout-api',
      timestamp: '2026-12-09T12:00:00.000Z',
    };

    expect(HealthResponseSchema.parse(payload)).toEqual(payload);
  });

  it('rejects an invalid status', () => {
    expect(() =>
      HealthResponseSchema.parse({
        status: 'down',
        service: 'workout-api',
        timestamp: '2026-12-09T12:00:00.000Z',
      }),
    ).toThrow();
  });
});
