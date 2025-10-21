import type { SimplifiedConditions } from '../types/dashboard';
import type { HourlyCondition } from '../types/hourly';
import type { BeachSpot } from '../types/nearby';
import { GlassCard } from './GlassCard';
import { ModernWaveDisplay } from './ModernWaveDisplay';
import { MinimalStatCard } from './MinimalStatCard';
import { HourlyChart } from './HourlyChart';
import { NearbyBeaches } from './NearbyBeaches';
import { SurfMap } from './SurfMap';

interface SurfDashboardProps {
  conditions: SimplifiedConditions;
  hourlyData: HourlyCondition[];
  nearbySpots: BeachSpot[];
}

export function SurfDashboard({ conditions, hourlyData, nearbySpots }: SurfDashboardProps) {
  const qualityLabels = {
    epic: 'EPIC',
    good: 'GOOD',
    fair: 'FAIR',
    poor: 'POOR',
  };

  const windLabels = {
    offshore: 'Offshore',
    onshore: 'Onshore',
    'cross-shore': 'Cross-shore',
    light: 'Light',
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl sm:text-7xl font-extralight tracking-tight text-gray-900 mb-3">
            {conditions.spotName}
          </h1>
          <p className="text-xl text-gray-600 font-light mb-4">{conditions.location}</p>
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-md">
            <span className="text-sm uppercase tracking-widest text-white font-medium">
              {qualityLabels[conditions.quality]}
            </span>
          </div>
        </div>

        {/* Nearby Beaches */}
        <div className="mb-8">
          <NearbyBeaches spots={nearbySpots} />
        </div>

        {/* AI Commentary */}
        <GlassCard className="p-8 mb-8">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-xs uppercase tracking-widest text-gray-500 font-medium mb-3">
                AI Analysis
              </h3>
              <p className="text-gray-700 leading-relaxed font-light text-lg">
                {conditions.aiCommentary}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Wave Height - Hero */}
        <GlassCard className="p-12 mb-8 bg-gradient-to-r from-blue-500 to-cyan-500">
          <ModernWaveDisplay
            min={conditions.waveHeight.min}
            max={conditions.waveHeight.max}
            unit={conditions.waveHeight.unit}
          />
        </GlassCard>

        {/* Hourly Forecast Chart */}
        <GlassCard className="p-8 mb-8">
          <HourlyChart data={hourlyData} />
        </GlassCard>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <MinimalStatCard
              label="Wind"
              value={windLabels[conditions.windCondition]}
              subtitle={`${conditions.windSpeed} mph`}
            />
          </GlassCard>

          <GlassCard className="p-6">
            <MinimalStatCard
              label="Tide"
              value={conditions.tide.current}
              subtitle={conditions.tide.nextChange}
            />
          </GlassCard>

          <GlassCard className="p-6">
            <MinimalStatCard
              label="Water"
              value={conditions.waterTemp}
              unit="°F"
            />
          </GlassCard>

          <GlassCard className="p-6">
            <MinimalStatCard
              label="Crowd"
              value={conditions.crowdLevel}
            />
          </GlassCard>
        </div>

        {/* Best Time */}
        <GlassCard className="p-8 mb-8 bg-gradient-to-r from-blue-500 to-cyan-500">
          <div className="text-center">
            <div className="text-xs uppercase tracking-widest text-white/80 font-medium mb-4">
              Best Time to Surf
            </div>
            <p className="text-2xl font-light text-white">
              {conditions.bestTimeToSurf}
            </p>
          </div>
        </GlassCard>

        {/* Surf Map */}
        <SurfMap
          spots={nearbySpots}
          currentLocation={{
            lat: 37.5025,
            lng: -122.4726,
            name: conditions.spotName,
          }}
        />
      </div>
    </div>
  );
}
