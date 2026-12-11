import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchHealth } from './health';

describe('fetchHealth', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('parses a successful health response', async () => {
    const payload = {
      status: 'ok',
      service: 'workout-api',
      timestamp: '2026-12-09T12:00:00.000Z',
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => payload,
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchHealth()).resolves.toEqual(payload);
    expect(fetchMock).toHaveBeenCalledWith('/api/health');
  });

  it('throws when the response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({}),
      }),
    );

    await expect(fetchHealth()).rejects.toThrow('Health check failed with status 503');
  });

  it('throws when the response body fails schema validation', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          status: 'down',
          service: 'workout-api',
          timestamp: '2026-12-09T12:00:00.000Z',
        }),
      }),
    );

    await expect(fetchHealth()).rejects.toThrow();
  });

  it('throws when required fields are missing from the body', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ status: 'ok' }),
      }),
    );

    await expect(fetchHealth()).rejects.toThrow();
  });
});
