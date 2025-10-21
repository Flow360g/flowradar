interface MinimalStatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
}

export function MinimalStatCard({ label, value, unit, subtitle }: MinimalStatCardProps) {
  return (
    <div className="text-center py-6">
      <div className="text-sm uppercase tracking-widest text-gray-500 font-medium mb-3">
        {label}
      </div>
      <div className="text-5xl font-extralight text-gray-900 mb-1">
        {value}
        {unit && <span className="text-2xl ml-1 text-gray-600">{unit}</span>}
      </div>
      {subtitle && (
        <div className="text-xs text-gray-500 mt-2">{subtitle}</div>
      )}
    </div>
  );
}
