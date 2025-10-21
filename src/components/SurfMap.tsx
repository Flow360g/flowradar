import type { BeachSpot } from '../types/nearby';

interface SurfMapProps {
  spots: BeachSpot[];
  currentLocation: { lat: number; lng: number; name: string };
}

export function SurfMap({ spots, currentLocation }: SurfMapProps) {
  const qualityColors = {
    epic: 'bg-emerald-500',
    good: 'bg-blue-500',
    fair: 'bg-yellow-500',
    poor: 'bg-red-500',
  };

  return (
    <div className="w-full">
      <h2 className="text-xs uppercase tracking-widest text-gray-500 font-medium mb-4">
        Surf Map
      </h2>

      {/* Map Container - Placeholder for actual map integration */}
      <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl overflow-hidden border border-gray-200" style={{ height: '500px' }}>
        {/* Map Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-blue-400" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Current Location Marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            {/* Pulse Animation */}
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
            {/* Main Marker */}
            <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <div className="bg-white px-3 py-1 rounded-lg shadow-md border border-gray-200">
                <div className="text-xs font-medium text-gray-900">{currentLocation.name}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Spot Markers */}
        {spots.map((spot, idx) => {
          // Position markers around the current location
          const positions = [
            { top: '25%', left: '30%' },
            { top: '40%', left: '65%' },
            { top: '60%', left: '25%' },
            { top: '70%', left: '70%' },
          ];

          const position = positions[idx % positions.length];

          return (
            <div
              key={idx}
              className="absolute z-10 group"
              style={position}
            >
              <div className="relative">
                {/* Marker Dot */}
                <div className={`w-8 h-8 ${qualityColors[spot.quality]} rounded-full border-3 border-white shadow-lg transition-transform duration-200 group-hover:scale-110`}></div>

                {/* Info Tooltip */}
                <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-200 whitespace-nowrap">
                    <div className="font-medium text-gray-900 mb-1">{spot.name}</div>
                    <div className="text-xs text-gray-600">{spot.waveHeight}</div>
                    <div className="text-xs text-gray-500">{spot.distance} away</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Map Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 border border-gray-200 shadow-lg">
          <div className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-2">
            Conditions
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs text-gray-700">Epic</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-xs text-gray-700">Good</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs text-gray-700">Fair</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs text-gray-700">Poor</span>
            </div>
          </div>
        </div>

        {/* Integration Note */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-200 shadow-md">
          <div className="text-xs text-gray-600">
            Map placeholder - ready for Google Maps / Mapbox integration
          </div>
        </div>
      </div>
    </div>
  );
}
