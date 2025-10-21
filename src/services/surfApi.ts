import type { SurfSpot, SurfConditions, SurfForecast } from '../types/surf';

// Mock data service - replace with actual API calls
export const surfApi = {
  async getSurfSpots(): Promise<SurfSpot[]> {
    // TODO: Replace with actual API call
    return [
      {
        id: '1',
        name: 'Pipeline',
        location: {
          lat: 21.6647,
          lng: -158.0533,
          address: 'Oahu, Hawaii',
        },
        rating: 4.8,
      },
    ];
  },

  async getSurfConditions(spotId: string): Promise<SurfConditions> {
    // TODO: Replace with actual API call
    return {
      spotId,
      waveHeight: 6,
      waveHeightUnit: 'ft',
      wavePeriod: 12,
      windSpeed: 10,
      windSpeedUnit: 'mph',
      windDirection: 270,
      tide: 'medium',
      timestamp: new Date(),
    };
  },

  async getSurfForecast(spotId: string): Promise<SurfForecast> {
    // TODO: Replace with actual API call
    const conditions = await this.getSurfConditions(spotId);
    return {
      spotId,
      forecasts: [conditions],
    };
  },
};
