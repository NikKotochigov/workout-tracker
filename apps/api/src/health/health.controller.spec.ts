import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { HealthResponseSchema } from '@workout/shared';
import { HealthController } from './health.controller';

describe('HealthController', () => {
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
});
