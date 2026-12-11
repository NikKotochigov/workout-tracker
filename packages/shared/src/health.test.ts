import { describe, expect, it } from 'vitest';
import { HealthResponseSchema } from './health';

const validPayload = {
  status: 'ok' as const,
  service: 'workout-api',
  timestamp: '2026-12-09T12:00:00.000Z',
};

describe('HealthResponseSchema', () => {
  it('parses a valid health response', () => {
    expect(HealthResponseSchema.parse(validPayload)).toEqual(validPayload);
  });

  it('accepts an empty service string', () => {
    const payload = { ...validPayload, service: '' };

    expect(HealthResponseSchema.parse(payload)).toEqual(payload);
  });

  it('rejects an invalid status', () => {
    expect(() =>
      HealthResponseSchema.parse({
        ...validPayload,
        status: 'down',
      }),
    ).toThrow();
  });

  it('rejects missing required fields', () => {
    expect(() => HealthResponseSchema.parse({})).toThrow();
    expect(() =>
      HealthResponseSchema.parse({
        status: 'ok',
        service: 'workout-api',
      }),
    ).toThrow();
    expect(() =>
      HealthResponseSchema.parse({
        status: 'ok',
        timestamp: '2026-12-09T12:00:00.000Z',
      }),
    ).toThrow();
  });

  it('rejects wrong field types', () => {
    expect(() =>
      HealthResponseSchema.parse({
        ...validPayload,
        service: 123,
      }),
    ).toThrow();
    expect(() =>
      HealthResponseSchema.parse({
        ...validPayload,
        timestamp: 1_704_124_800_000,
      }),
    ).toThrow();
    expect(() =>
      HealthResponseSchema.parse({
        ...validPayload,
        status: true,
      }),
    ).toThrow();
  });

  it('rejects null and undefined', () => {
    expect(() => HealthResponseSchema.parse(null)).toThrow();
    expect(() => HealthResponseSchema.parse(undefined)).toThrow();
  });
});
