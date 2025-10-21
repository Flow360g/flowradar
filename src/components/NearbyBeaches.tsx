import type { BeachSpot } from '../types/nearby';

interface NearbyBeachesProps {
  spots: BeachSpot[];
}

export function NearbyBeaches({ spots }: NearbyBeachesProps) {
  const qualityColors = {
    epic: 'bg-emerald-500',
    good: 'bg-blue-500',
    fair: 'bg-yellow-500',
    poor: 'bg-red-500',
  };

  return (
    <div className="w-full">
      <h2 className="text-xs uppercase tracking-widest text-gray-500 font-medium mb-4">
        Nearby Beaches
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {spots.map((spot, idx) => (
          <button
            key={idx}
            className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-500 hover:shadow-md transition-all duration-200 text-left"
          >
            {/* Quality Indicator */}
            <div className={`w-3 h-3 rounded-full ${qualityColors[spot.quality]} flex-shrink-0`} />

            {/* Beach Info */}
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 truncate">
                {spot.name}
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span>{spot.distance}</span>
                <span>•</span>
                <span>{spot.waveHeight}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
