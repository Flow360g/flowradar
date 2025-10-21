import { useState } from 'react';
import { GlassCard } from './components/GlassCard';

export function TestApi() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testApiCall = async () => {
    setLoading(true);
    setResult('Making API call...');

    const apiKey = import.meta.env.VITE_STORMGLASS_API_KEY;

    if (!apiKey) {
      setResult('❌ No API key found in .env file');
      setLoading(false);
      return;
    }

    try {
      const lat = 37.4943;
      const lng = -122.4965;

      // Simple request with just waveHeight
      const url = `https://api.stormglass.io/v2/weather/point?lat=${lat}&lng=${lng}&params=waveHeight`;

      console.log('Making request to:', url);

      const response = await fetch(url, {
        headers: {
          'Authorization': apiKey,
        },
      });

      const data = await response.json();

      console.log('Response:', data);

      if (response.ok) {
        const firstHour = data.hours?.[0];
        const waveHeight = firstHour?.waveHeight?.noaa ?? firstHour?.waveHeight?.sg ?? 'N/A';
        setResult(`✅ Success! Wave height: ${waveHeight}ft\n\nFull response:\n${JSON.stringify(data, null, 2)}`);
      } else {
        setResult(`❌ Error ${response.status}:\n${JSON.stringify(data, null, 2)}`);
      }
    } catch (err) {
      setResult(`❌ Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <GlassCard className="p-8 max-w-4xl w-full">
        <h1 className="text-3xl font-light text-white mb-6 text-center">
          Stormglass API Test
        </h1>

        <div className="text-center mb-6">
          <button
            onClick={testApiCall}
            disabled={loading}
            className="px-8 py-3 bg-white/20 hover:bg-white/30 disabled:bg-white/10 text-white rounded-xl transition-all"
          >
            {loading ? 'Testing...' : 'Test API Call'}
          </button>
        </div>

        {result && (
          <div className="bg-black/20 rounded-xl p-4 text-white/90 font-mono text-sm whitespace-pre-wrap break-words">
            {result}
          </div>
        )}

        <div className="mt-6 text-white/60 text-xs text-center">
          This will make ONE simple API request for wave height data only
        </div>
      </GlassCard>
    </div>
  );
}
