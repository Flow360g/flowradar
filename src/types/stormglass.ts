// Stormglass API response types
export interface StormglassHourData {
  time: string;
  waveHeight?: { noaa?: number; sg?: number };
  wavePeriod?: { noaa?: number; sg?: number };
  waveDirection?: { noaa?: number; sg?: number };
  windSpeed?: { noaa?: number; sg?: number };
  windDirection?: { noaa?: number; sg?: number };
  waterTemperature?: { noaa?: number; sg?: number };
  swellHeight?: { noaa?: number; sg?: number };
  swellPeriod?: { noaa?: number; sg?: number };
  swellDirection?: { noaa?: number; sg?: number };
}

export interface StormglassResponse {
  hours: StormglassHourData[];
  meta: {
    cost: number;
    dailyQuota: number;
    lat: number;
    lng: number;
    params: string[];
    requestCount: number;
  };
}
