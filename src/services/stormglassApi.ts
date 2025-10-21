import type { StormglassResponse, StormglassHourData } from '../types/stormglass';

const API_KEY = import.meta.env.VITE_STORMGLASS_API_KEY;
const BASE_URL = 'https://api.stormglass.io/v2';

export interface FetchWeatherParams {
  lat: number;
  lng: number;
}

export const stormglassApi = {
  async fetchWeatherData({ lat, lng }: FetchWeatherParams): Promise<StormglassResponse> {
    if (!API_KEY) {
      throw new Error('Stormglass API key is not configured. Please add VITE_STORMGLASS_API_KEY to your .env file');
    }

    const params = [
      'waveHeight',
      'wavePeriod',
      'waveDirection',
      'windSpeed',
      'windDirection',
      'waterTemperature',
      'swellHeight',
      'swellPeriod',
      'swellDirection',
    ].join(',');

    const url = `${BASE_URL}/weather/point?lat=${lat}&lng=${lng}&params=${params}`;

    const response = await fetch(url, {
      headers: {
        'Authorization': API_KEY,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Stormglass API error: ${response.status} - ${error}`);
    }

    return response.json();
  },

  // Helper to get the preferred source value (prioritize NOAA, fallback to Stormglass)
  getValue(data: { noaa?: number; sg?: number } | undefined): number | null {
    if (!data) return null;
    return data.noaa ?? data.sg ?? null;
  },
};
