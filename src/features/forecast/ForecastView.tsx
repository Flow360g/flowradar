import type { SurfConditions } from '../../types/surf';

interface ForecastViewProps {
  conditions: SurfConditions[];
}

export function ForecastView({ conditions }: ForecastViewProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Forecast</h2>
      <div className="space-y-4">
        {conditions.map((condition, idx) => (
          <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-600 text-sm">Wave Height</span>
                <p className="text-lg font-semibold text-gray-800">
                  {condition.waveHeight} {condition.waveHeightUnit}
                </p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Wind Speed</span>
                <p className="text-lg font-semibold text-gray-800">
                  {condition.windSpeed} {condition.windSpeedUnit}
                </p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Period</span>
                <p className="text-lg font-semibold text-gray-800">
                  {condition.wavePeriod}s
                </p>
              </div>
              <div>
                <span className="text-gray-600 text-sm">Tide</span>
                <p className="text-lg font-semibold text-gray-800 capitalize">
                  {condition.tide}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
