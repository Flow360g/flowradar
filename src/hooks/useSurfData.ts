import { useState, useEffect, useRef, useCallback } from 'react';
import type { SimplifiedConditions } from '../types/dashboard';
import type { HourlyCondition } from '../types/hourly';
import { stormglassApi } from '../services/stormglassApi';
import { transformToSimplifiedConditions, transformToHourlyConditions } from '../utils/dataTransform';

interface UseSurfDataParams {
  lat: number;
  lng: number;
  spotName: string;
  location: string;
}

interface UseSurfDataResult {
  conditions: SimplifiedConditions | null;
  hourlyData: HourlyCondition[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useSurfData({ lat, lng, spotName, location }: UseSurfDataParams): UseSurfDataResult {
  const [conditions, setConditions] = useState<SimplifiedConditions | null>(null);
  const [hourlyData, setHourlyData] = useState<HourlyCondition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const hasFetchedRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    try {
      setLoading(true);
      setError(null);

      console.log('Fetching surf data from Stormglass API...');
      const data = await stormglassApi.fetchWeatherData({ lat, lng });
      console.log('API call successful');

      const transformedConditions = transformToSimplifiedConditions(data, spotName, location);
      const transformedHourly = transformToHourlyConditions(data);

      setConditions(transformedConditions);
      setHourlyData(transformedHourly);
    } catch (err) {
      console.error('Error fetching surf data:', err);
      setError(err instanceof Error ? err : new Error('Failed to fetch surf data'));
    } finally {
      setLoading(false);
    }
  }, [lat, lng, spotName, location]);

  useEffect(() => {
    // Only fetch once on mount
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchData();
    }

    return () => {
      // Cleanup on unmount
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData]);

  return {
    conditions,
    hourlyData,
    loading,
    error,
    refetch: fetchData,
  };
}
