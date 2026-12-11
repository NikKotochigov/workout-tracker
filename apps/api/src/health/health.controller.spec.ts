import { Test } from '@nestjs/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HealthResponseSchema } from '@workout/shared';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns a valid health payload', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = controller.getHealth();

    expect(HealthResponseSchema.parse(result)).toEqual(result);
    expect(result.status).toBe('ok');
    expect(result.service).toBe('workout-api');
  });

  it('returns a current ISO timestamp', async () => {
    const fixedNow = new Date('2026-12-11T12:00:00.000Z');
    vi.setSystemTime(fixedNow);

    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = controller.getHealth();

    expect(result.timestamp).toBe(fixedNow.toISOString());
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });
});
