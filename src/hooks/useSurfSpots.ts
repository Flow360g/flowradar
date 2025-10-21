import { useState, useEffect } from 'react';
import type { SurfSpot } from '../types/surf';
import { surfApi } from '../services/surfApi';

export function useSurfSpots() {
  const [spots, setSpots] = useState<SurfSpot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchSpots = async () => {
      try {
        setLoading(true);
        const data = await surfApi.getSurfSpots();
        if (mounted) {
          setSpots(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch spots'));
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchSpots();

    return () => {
      mounted = false;
    };
  }, []);

  return { spots, loading, error };
}
