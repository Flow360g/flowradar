import type { HourlyCondition } from '../types/hourly';

interface HourlyChartProps {
  data: HourlyCondition[];
}

export function HourlyChart({ data }: HourlyChartProps) {
  const maxWave = Math.max(...data.map(d => d.waveHeight));
  const maxWind = Math.max(...data.map(d => d.windSpeed));

  return (
    <div className="w-full">
      <h3 className="text-xs uppercase tracking-widest text-gray-500 font-medium mb-6">
        24-Hour Forecast
      </h3>

      <div className="relative">
        {/* Chart Grid */}
        <div className="flex items-end justify-between space-x-2 h-48 mb-4">
          {data.map((hour, idx) => {
            const wavePercent = (hour.waveHeight / maxWave) * 100;
            const quality = hour.quality;

            let barColor = 'bg-red-400/60';
            if (quality >= 70) barColor = 'bg-emerald-400/60';
            else if (quality >= 40) barColor = 'bg-yellow-400/60';

            return (
              <div key={idx} className="flex-1 flex flex-col items-center group">
                {/* Bar */}
                <div className="w-full flex flex-col items-center justify-end h-40 relative">
                  <div
                    className={`w-full ${barColor} rounded-t-lg transition-all duration-300 group-hover:opacity-100 opacity-80 relative`}
                    style={{ height: `${wavePercent}%` }}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl px-3 py-2 text-xs text-white whitespace-nowrap">
                        <div className="font-medium">{hour.waveHeight}ft</div>
                        <div className="text-white/60">{hour.windSpeed}mph</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Time Label */}
                <div className="mt-2 text-xs text-gray-500 font-light">
                  {hour.time}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 text-xs text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-emerald-400/60"></div>
            <span>Epic</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-yellow-400/60"></div>
            <span>Good</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-red-400/60"></div>
            <span>Poor</span>
          </div>
        </div>
      </div>

      {/* Secondary Info */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500 text-xs mb-1">Peak Waves</div>
            <div className="text-gray-900 font-light">
              {data.reduce((max, curr) => curr.waveHeight > max.waveHeight ? curr : max).time}
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-xs mb-1">Best Conditions</div>
            <div className="text-gray-900 font-light">
              {data.reduce((max, curr) => curr.quality > max.quality ? curr : max).time}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
