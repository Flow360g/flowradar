interface WaveHeightVisualProps {
  min: number;
  max: number;
  unit: string;
}

export function WaveHeightVisual({ min, max, unit }: WaveHeightVisualProps) {
  const avg = (min + max) / 2;
  const heightPercentage = Math.min((avg / 15) * 100, 100);

  return (
    <div className="flex items-end space-x-2 h-32">
      <div className="flex-1 flex flex-col justify-end">
        <div
          className="bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-500"
          style={{ height: `${heightPercentage}%` }}
        >
          <div className="w-full h-full relative overflow-hidden">
            {/* Wave animation */}
            <div className="absolute inset-0 opacity-30">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path
                  d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z"
                  fill="white"
                  className="animate-pulse"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center mb-2">
        <div className="text-3xl font-bold text-gray-800">{min}-{max}</div>
        <div className="text-sm text-gray-600 uppercase">{unit}</div>
      </div>
    </div>
  );
}
