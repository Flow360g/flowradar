interface WindIndicatorProps {
  condition: 'offshore' | 'onshore' | 'cross-shore' | 'light';
  speed: number;
}

const windConfig = {
  offshore: {
    icon: '🌊',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-300',
    label: 'Offshore',
    description: 'Clean conditions',
  },
  onshore: {
    icon: '💨',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-300',
    label: 'Onshore',
    description: 'Choppy waves',
  },
  'cross-shore': {
    icon: '↔️',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-300',
    label: 'Cross-shore',
    description: 'Side wind',
  },
  light: {
    icon: '🍃',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    label: 'Light',
    description: 'Glassy',
  },
};

export function WindIndicator({ condition, speed }: WindIndicatorProps) {
  const config = windConfig[condition];

  return (
    <div className={`${config.bg} ${config.border} border-2 rounded-xl p-4`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-2xl">{config.icon}</span>
            <span className={`font-bold text-lg ${config.color}`}>{config.label}</span>
          </div>
          <p className="text-sm text-gray-600">{config.description}</p>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${config.color}`}>{speed}</div>
          <div className="text-xs text-gray-500">mph</div>
        </div>
      </div>
    </div>
  );
}
