export interface SimplifiedConditions {
  spotName: string;
  location: string;
  quality: 'epic' | 'good' | 'fair' | 'poor';
  waveHeight: {
    min: number;
    max: number;
    unit: 'ft';
  };
  windCondition: 'offshore' | 'onshore' | 'cross-shore' | 'light';
  windSpeed: number;
  tide: {
    current: 'low' | 'medium' | 'high';
    nextChange: string;
  };
  waterTemp: number;
  aiCommentary: string;
  bestTimeToSurf: string;
  crowdLevel: 'empty' | 'light' | 'moderate' | 'crowded';
}
