interface ModernWaveDisplayProps {
  min: number;
  max: number;
  unit: string;
}

export function ModernWaveDisplay({ min, max, unit }: ModernWaveDisplayProps) {
  return (
    <div className="text-center">
      <div className="text-7xl font-light tracking-tight text-white mb-2">
        {min}-{max}
        <span className="text-4xl ml-2 font-extralight">{unit}</span>
      </div>
      <div className="text-sm uppercase tracking-widest text-white/80 font-medium">
        Wave Height
      </div>
    </div>
  );
}
