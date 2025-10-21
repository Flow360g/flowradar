interface QualityBadgeProps {
  quality: 'epic' | 'good' | 'fair' | 'poor';
}

const qualityConfig = {
  epic: {
    bg: 'bg-gradient-to-r from-purple-500 to-pink-500',
    text: 'text-white',
    label: '🔥 EPIC',
    glow: 'shadow-lg shadow-purple-500/50',
  },
  good: {
    bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
    text: 'text-white',
    label: '✨ GOOD',
    glow: 'shadow-lg shadow-green-500/50',
  },
  fair: {
    bg: 'bg-gradient-to-r from-yellow-400 to-orange-400',
    text: 'text-white',
    label: '👌 FAIR',
    glow: 'shadow-lg shadow-yellow-500/50',
  },
  poor: {
    bg: 'bg-gradient-to-r from-gray-400 to-gray-500',
    text: 'text-white',
    label: '😕 POOR',
    glow: 'shadow-lg shadow-gray-500/50',
  },
};

export function QualityBadge({ quality }: QualityBadgeProps) {
  const config = qualityConfig[quality];

  return (
    <div className={`${config.bg} ${config.text} ${config.glow} px-6 py-3 rounded-full font-bold text-lg inline-block`}>
      {config.label}
    </div>
  );
}
