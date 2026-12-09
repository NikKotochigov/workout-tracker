import { describe, expect, it, vi } from 'vitest';
import { fetchHealth } from './health';

describe('fetchHealth', () => {
  it('parses a successful health response', async () => {
    const payload = {
      status: 'ok',
      service: 'workout-api',
      timestamp: '2026-12-09T12:00:00.000Z',
    };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => payload,
      }),
    );

    await expect(fetchHealth()).resolves.toEqual(payload);
  });
});
