import type { StormglassResponse } from '../types/stormglass';
import type { SimplifiedConditions } from '../types/dashboard';
import type { HourlyCondition } from '../types/hourly';
import { stormglassApi } from '../services/stormglassApi';

// Calculate surf quality based on conditions
function calculateQuality(
  waveHeight: number,
  windSpeed: number,
  wavePeriod: number
): { quality: 'epic' | 'good' | 'fair' | 'poor'; score: number } {
  let score = 50; // base score

  // Wave height scoring (ideal: 4-8ft)
  if (waveHeight >= 4 && waveHeight <= 8) score += 30;
  else if (waveHeight >= 2 && waveHeight < 4) score += 20;
  else if (waveHeight > 8 && waveHeight <= 12) score += 20;
  else if (waveHeight < 2) score -= 20;

  // Wind speed scoring (lower is better, offshore ideal)
  if (windSpeed < 5) score += 20;
  else if (windSpeed >= 5 && windSpeed < 10) score += 10;
  else if (windSpeed >= 10 && windSpeed < 15) score -= 10;
  else score -= 20;

  // Wave period scoring (longer is better)
  if (wavePeriod >= 12) score += 20;
  else if (wavePeriod >= 8) score += 10;
  else if (wavePeriod < 6) score -= 10;

  // Determine quality tier
  let quality: 'epic' | 'good' | 'fair' | 'poor';
  if (score >= 80) quality = 'epic';
  else if (score >= 60) quality = 'good';
  else if (score >= 40) quality = 'fair';
  else quality = 'poor';

  return { quality, score };
}

// Determine wind condition based on speed and direction
function getWindCondition(
  windSpeed: number,
  windDirection: number,
  waveDirection: number
): 'offshore' | 'onshore' | 'cross-shore' | 'light' {
  if (windSpeed < 5) return 'light';

  // Calculate angle difference
  let diff = Math.abs(windDirection - waveDirection);
  if (diff > 180) diff = 360 - diff;

  // Offshore: wind blowing from land to sea (opposite to waves)
  if (diff > 135 && diff <= 225) return 'offshore';
  // Onshore: wind blowing from sea to land (same direction as waves)
  if (diff <= 45) return 'onshore';
  // Cross-shore: wind blowing perpendicular
  return 'cross-shore';
}

export function transformToSimplifiedConditions(
  data: StormglassResponse,
  spotName: string,
  location: string
): SimplifiedConditions {
  const currentHour = data.hours[0];

  const waveHeight = stormglassApi.getValue(currentHour.waveHeight) ?? 0;
  const windSpeed = stormglassApi.getValue(currentHour.windSpeed) ?? 0;
  const wavePeriod = stormglassApi.getValue(currentHour.wavePeriod) ?? 0;
  const windDirection = stormglassApi.getValue(currentHour.windDirection) ?? 0;
  const waveDirection = stormglassApi.getValue(currentHour.waveDirection) ?? 0;
  const waterTemp = stormglassApi.getValue(currentHour.waterTemperature) ?? 60;

  const { quality } = calculateQuality(waveHeight, windSpeed, wavePeriod);
  const windCondition = getWindCondition(windSpeed, windDirection, waveDirection);

  // Find best time based on quality scores
  const hourlyScores = data.hours.slice(0, 12).map((hour) => {
    const wh = stormglassApi.getValue(hour.waveHeight) ?? 0;
    const ws = stormglassApi.getValue(hour.windSpeed) ?? 0;
    const wp = stormglassApi.getValue(hour.wavePeriod) ?? 0;
    return calculateQuality(wh, ws, wp);
  });

  const bestHourIndex = hourlyScores.reduce(
    (maxIdx, curr, idx, arr) => (curr.score > arr[maxIdx].score ? idx : maxIdx),
    0
  );

  const bestTime = new Date(data.hours[bestHourIndex].time);
  const bestTimeStr = `${bestTime.getHours()}:00 ${bestTime.getHours() >= 12 ? 'PM' : 'AM'}`;

  return {
    spotName,
    location,
    quality,
    waveHeight: {
      min: Math.max(0, waveHeight - 1),
      max: waveHeight + 1,
      unit: 'ft',
    },
    windCondition,
    windSpeed: Math.round(windSpeed * 2.237), // m/s to mph
    tide: {
      current: 'medium', // Stormglass doesn't provide tide in basic plan
      nextChange: 'Check local tide chart',
    },
    waterTemp: Math.round((waterTemp * 9/5) + 32), // Celsius to Fahrenheit
    aiCommentary: generateAICommentary(quality, waveHeight, windSpeed, windCondition),
    bestTimeToSurf: bestTimeStr,
    crowdLevel: quality === 'epic' ? 'crowded' : quality === 'good' ? 'moderate' : 'light',
  };
}

export function transformToHourlyConditions(data: StormglassResponse): HourlyCondition[] {
  return data.hours.slice(0, 12).map((hour) => {
    const waveHeight = stormglassApi.getValue(hour.waveHeight) ?? 0;
    const windSpeed = stormglassApi.getValue(hour.windSpeed) ?? 0;
    const wavePeriod = stormglassApi.getValue(hour.wavePeriod) ?? 0;

    const { score } = calculateQuality(waveHeight, windSpeed, wavePeriod);

    const time = new Date(hour.time);
    const timeStr = `${time.getHours()}${time.getHours() >= 12 ? 'PM' : 'AM'}`;

    return {
      time: timeStr,
      waveHeight: Math.round(waveHeight * 10) / 10,
      windSpeed: Math.round(windSpeed * 2.237), // m/s to mph
      quality: score,
    };
  });
}

function generateAICommentary(
  quality: string,
  waveHeight: number,
  windSpeed: number,
  windCondition: string
): string {
  const windSpeedMph = Math.round(windSpeed * 2.237);

  if (quality === 'epic') {
    return `Absolutely firing today! ${waveHeight.toFixed(1)}ft waves with ${windCondition} winds at ${windSpeedMph}mph creating pristine conditions. This is what you've been waiting for - grab your board and get out there before it changes!`;
  } else if (quality === 'good') {
    return `Solid session ahead! ${waveHeight.toFixed(1)}ft waves with ${windCondition} conditions. Winds at ${windSpeedMph}mph are manageable. Great day to get some quality waves in.`;
  } else if (quality === 'fair') {
    return `Rideable conditions with ${waveHeight.toFixed(1)}ft waves. ${windCondition} winds at ${windSpeedMph}mph mean it won't be perfect, but you can still get some decent rides if you're not too picky.`;
  } else {
    return `Challenging conditions today. ${waveHeight.toFixed(1)}ft waves with ${windCondition} winds at ${windSpeedMph}mph. Might be better to wait for improved conditions, but beginners could still practice in the smaller stuff.`;
  }
}
