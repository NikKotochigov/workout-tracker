import { useQuery } from '@tanstack/react-query';
import { fetchHealth } from '../api/health';

export function HealthStatus() {
  const { data, error, isLoading, isFetching } = useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
  });

  if (isLoading) {
    return <p>Checking API health…</p>;
  }

  if (error) {
    return <p>API health check failed: {error.message}</p>;
  }

  if (!data) {
    return <p>No health data</p>;
  }

  return (
    <section>
      <h2>API Health</h2>
      <p>
        Status: <strong>{data.status}</strong>
        {isFetching ? ' (refreshing…)' : null}
      </p>
      <p>Service: {data.service}</p>
      <p>Timestamp: {data.timestamp}</p>
    </section>
  );
}
