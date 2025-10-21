export interface SurfSpot {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  rating: number;
}

export interface SurfConditions {
  spotId: string;
  waveHeight: number;
  waveHeightUnit: 'ft' | 'm';
  wavePeriod: number;
  windSpeed: number;
  windSpeedUnit: 'mph' | 'kph';
  windDirection: number;
  tide: 'low' | 'medium' | 'high';
  timestamp: Date;
}

export interface SurfForecast {
  spotId: string;
  forecasts: SurfConditions[];
}
