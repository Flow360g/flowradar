import type { SurfSpot } from '../types/surf';

interface SurfSpotCardProps {
  spot: SurfSpot;
  onClick?: () => void;
}

export function SurfSpotCard({ spot, onClick }: SurfSpotCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer"
    >
      <h3 className="text-xl font-semibold text-gray-800">{spot.name}</h3>
      <p className="text-gray-600 text-sm mt-1">{spot.location.address}</p>
      <div className="mt-3 flex items-center">
        <span className="text-yellow-500">★</span>
        <span className="ml-1 text-gray-700">{spot.rating.toFixed(1)}</span>
      </div>
    </div>
  );
}
