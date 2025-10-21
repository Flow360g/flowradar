import { useState } from 'react';
import { SurfDashboard } from './components/SurfDashboard';
import { Navigation } from './components/Navigation';
import { GlassCard } from './components/GlassCard';
import type { SimplifiedConditions } from './types/dashboard';
import type { HourlyCondition } from './types/hourly';
import type { BeachSpot } from './types/nearby';

type Page = 'surf-report' | 'wishlist' | 'settings';

// Mock data for development (API quota limited)
const mockConditions: SimplifiedConditions = {
  spotName: 'Mavericks',
  location: 'Half Moon Bay, California',
  quality: 'good',
  waveHeight: {
    min: 6,
    max: 8,
    unit: 'ft',
  },
  windCondition: 'offshore',
  windSpeed: 12,
  tide: {
    current: 'medium',
    nextChange: 'High at 3:45 PM',
  },
  waterTemp: 58,
  aiCommentary: "Waiting for API quota to refresh... This is preview mode with mock data. Solid conditions expected with 6-8ft waves and clean offshore winds. Perfect for an afternoon session!",
  bestTimeToSurf: '2:00 PM - 5:00 PM',
  crowdLevel: 'moderate',
};

const mockHourlyData: HourlyCondition[] = [
  { time: '6AM', waveHeight: 5, windSpeed: 8, quality: 55 },
  { time: '7AM', waveHeight: 5.5, windSpeed: 9, quality: 60 },
  { time: '8AM', waveHeight: 6, windSpeed: 10, quality: 70 },
  { time: '9AM', waveHeight: 6.5, windSpeed: 11, quality: 75 },
  { time: '10AM', waveHeight: 7, windSpeed: 12, quality: 80 },
  { time: '11AM', waveHeight: 7.5, windSpeed: 12, quality: 85 },
  { time: '12PM', waveHeight: 8, windSpeed: 13, quality: 80 },
  { time: '1PM', waveHeight: 7.5, windSpeed: 14, quality: 75 },
  { time: '2PM', waveHeight: 7, windSpeed: 13, quality: 70 },
  { time: '3PM', waveHeight: 6.5, windSpeed: 12, quality: 65 },
  { time: '4PM', waveHeight: 6, windSpeed: 11, quality: 60 },
  { time: '5PM', waveHeight: 5.5, windSpeed: 10, quality: 55 },
];

const mockNearbySpots: BeachSpot[] = [
  { name: 'Ocean Beach', distance: '2.1 mi', quality: 'good', waveHeight: '5-7 ft' },
  { name: 'Pacifica', distance: '4.8 mi', quality: 'fair', waveHeight: '4-6 ft' },
  { name: 'Montara', distance: '6.3 mi', quality: 'epic', waveHeight: '6-8 ft' },
  { name: 'Linda Mar', distance: '5.2 mi', quality: 'poor', waveHeight: '2-3 ft' },
];

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('surf-report');

  // Using mock data while API quota resets
  const conditions = mockConditions;
  const hourlyData = mockHourlyData;
  const loading = false;
  const error = null;

  const renderPage = () => {
    switch (currentPage) {
      case 'surf-report':
        return <SurfDashboard conditions={conditions} hourlyData={hourlyData} nearbySpots={mockNearbySpots} />;
      case 'wishlist':
        return (
          <div className="min-h-screen pt-24 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
                <h1 className="text-3xl font-light text-gray-900 mb-4">Wishlist</h1>
                <p className="text-gray-600">Save your favorite surf spots here</p>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen pt-24 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
                <h1 className="text-3xl font-light text-gray-900 mb-4">Settings</h1>
                <p className="text-gray-600">Configure your preferences</p>
              </div>
            </div>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard className="p-12">
          <div className="text-center">
            <div className="animate-pulse text-white/80 text-xl mb-4">
              Loading surf conditions...
            </div>
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (error) {
    const isQuotaExceeded = error.message.includes('quota exceeded');

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <GlassCard className="p-8 max-w-2xl">
          <div className="text-center">
            <div className="text-yellow-300 text-5xl mb-4">{isQuotaExceeded ? '📊' : '⚠️'}</div>
            <h2 className="text-2xl font-light text-white mb-4">
              {isQuotaExceeded ? 'API Quota Exceeded' : 'Unable to Load Surf Data'}
            </h2>
            <p className="text-white/70 mb-6">{error.message}</p>

            {isQuotaExceeded ? (
              <div className="bg-white/10 rounded-xl p-4 text-left space-y-4">
                <div>
                  <p className="text-sm text-white/60 mb-2">The Stormglass free tier includes:</p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc list-inside">
                    <li>10 API requests per day</li>
                    <li>Quota resets at midnight UTC</li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-2">Options:</p>
                  <ul className="text-sm text-white/80 space-y-1 list-disc list-inside">
                    <li>Wait until tomorrow when quota resets</li>
                    <li>Upgrade your plan at <a href="https://stormglass.io/pricing" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">stormglass.io/pricing</a></li>
                    <li>The app now makes only 1 request per page load (fixed)</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white/10 rounded-xl p-4 text-left">
                <p className="text-sm text-white/60 mb-2">To use real surf data:</p>
                <ol className="text-sm text-white/80 space-y-2 list-decimal list-inside">
                  <li>Get a free API key from <a href="https://stormglass.io/" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">stormglass.io</a></li>
                  <li>Add it to your <code className="bg-white/20 px-2 py-1 rounded">.env</code> file</li>
                  <li>Set <code className="bg-white/20 px-2 py-1 rounded">VITE_STORMGLASS_API_KEY=your_key_here</code></li>
                  <li>Restart the dev server</li>
                </ol>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    );
  }

  if (!conditions) {
    return null;
  }

  return (
    <>
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </>
  );
}

export default App;
