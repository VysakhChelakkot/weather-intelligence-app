import {
  WeatherApiResponse,
  LocationData,
  UnitSystem,
  WeatherConditionInfo,
  PlanningRecommendations,
  ActivityRating
} from '../types/weather';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Maps WMO Weather Interpretation Codes to human readable labels, descriptions, and icon styles.
 * WMO Code reference: https://open-meteo.com/en/docs
 */
export function getWeatherConditionInfo(code: number, isDay: number = 1): WeatherConditionInfo {
  switch (code) {
    case 0:
      return {
        code,
        label: isDay ? 'Clear Sky' : 'Clear Night',
        description: 'Sunny and clear skies with maximum visibility.',
        iconName: isDay ? 'Sun' : 'Moon',
        category: 'clear',
        gradientClass: isDay
          ? 'from-amber-400 via-orange-400 to-sky-500'
          : 'from-slate-900 via-indigo-950 to-blue-900',
        bgDarkClass: isDay
          ? 'bg-gradient-to-br from-amber-500/20 via-sky-500/10 to-indigo-500/10'
          : 'bg-gradient-to-br from-slate-950 via-indigo-950/80 to-blue-950/50',
      };
    case 1:
      return {
        code,
        label: 'Mainly Clear',
        description: 'Mostly sunny with faint wispy clouds.',
        iconName: isDay ? 'SunMedium' : 'MoonStar',
        category: 'clear',
        gradientClass: isDay
          ? 'from-sky-400 via-blue-400 to-indigo-500'
          : 'from-slate-900 via-slate-800 to-indigo-950',
        bgDarkClass: 'bg-gradient-to-br from-sky-500/15 via-blue-500/10 to-indigo-500/10',
      };
    case 2:
      return {
        code,
        label: 'Partly Cloudy',
        description: 'Scattered clouds with intermittent sunshine.',
        iconName: isDay ? 'CloudSun' : 'CloudMoon',
        category: 'cloudy',
        gradientClass: isDay
          ? 'from-blue-400 via-indigo-400 to-sky-600'
          : 'from-slate-900 via-indigo-900 to-slate-950',
        bgDarkClass: 'bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-slate-500/10',
      };
    case 3:
      return {
        code,
        label: 'Overcast',
        description: 'Dense cloud cover blocking direct sunlight.',
        iconName: 'Cloud',
        category: 'cloudy',
        gradientClass: 'from-slate-500 via-slate-600 to-zinc-700',
        bgDarkClass: 'bg-gradient-to-br from-slate-500/20 via-zinc-600/15 to-slate-800/10',
      };
    case 45:
    case 48:
      return {
        code,
        label: code === 48 ? 'Depositing Rime Fog' : 'Foggy',
        description: 'Reduced visibility due to low-lying fog and moisture.',
        iconName: 'CloudFog',
        category: 'fog',
        gradientClass: 'from-slate-400 via-zinc-500 to-slate-600',
        bgDarkClass: 'bg-gradient-to-br from-slate-400/20 via-zinc-500/15 to-slate-700/10',
      };
    case 51:
    case 53:
    case 55:
      return {
        code,
        label: 'Light Drizzle',
        description: 'Fine mist and intermittent gentle drizzle.',
        iconName: 'CloudDrizzle',
        category: 'drizzle',
        gradientClass: 'from-teal-500 via-cyan-600 to-blue-700',
        bgDarkClass: 'bg-gradient-to-br from-teal-500/20 via-cyan-600/15 to-blue-800/10',
      };
    case 56:
    case 57:
      return {
        code,
        label: 'Freezing Drizzle',
        description: 'Freezing rain creating slippery surfaces.',
        iconName: 'CloudSnow',
        category: 'drizzle',
        gradientClass: 'from-cyan-600 via-blue-600 to-slate-700',
        bgDarkClass: 'bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-slate-800/10',
      };
    case 61:
      return {
        code,
        label: 'Slight Rain',
        description: 'Gentle rain showers with occasional breaks.',
        iconName: 'CloudRain',
        category: 'rain',
        gradientClass: 'from-blue-500 via-cyan-600 to-indigo-700',
        bgDarkClass: 'bg-gradient-to-br from-blue-500/20 via-cyan-600/15 to-indigo-800/10',
      };
    case 63:
      return {
        code,
        label: 'Moderate Rain',
        description: 'Steady rain showers across the region.',
        iconName: 'CloudRain',
        category: 'rain',
        gradientClass: 'from-blue-600 via-indigo-600 to-slate-800',
        bgDarkClass: 'bg-gradient-to-br from-blue-600/25 via-indigo-600/20 to-slate-900/15',
      };
    case 65:
      return {
        code,
        label: 'Heavy Rain',
        description: 'Torrential downpours and high accumulation.',
        iconName: 'CloudRainWind',
        category: 'rain',
        gradientClass: 'from-indigo-600 via-blue-800 to-slate-900',
        bgDarkClass: 'bg-gradient-to-br from-indigo-600/30 via-blue-800/25 to-slate-950/20',
      };
    case 66:
    case 67:
      return {
        code,
        label: 'Freezing Rain',
        description: 'Sub-zero liquid rain freezing on impact.',
        iconName: 'CloudHail',
        category: 'rain',
        gradientClass: 'from-cyan-700 via-sky-800 to-slate-900',
        bgDarkClass: 'bg-gradient-to-br from-cyan-700/25 via-sky-800/20 to-slate-950/20',
      };
    case 71:
      return {
        code,
        label: 'Slight Snow',
        description: 'Light snow flurries dusting the ground.',
        iconName: 'Snowflake',
        category: 'snow',
        gradientClass: 'from-sky-300 via-indigo-400 to-slate-600',
        bgDarkClass: 'bg-gradient-to-br from-sky-400/20 via-indigo-400/15 to-slate-600/10',
      };
    case 73:
      return {
        code,
        label: 'Moderate Snow',
        description: 'Steady snowfall accumulation.',
        iconName: 'Snowflake',
        category: 'snow',
        gradientClass: 'from-blue-300 via-sky-500 to-indigo-700',
        bgDarkClass: 'bg-gradient-to-br from-blue-300/25 via-sky-500/20 to-indigo-800/15',
      };
    case 75:
      return {
        code,
        label: 'Heavy Snowfall',
        description: 'Heavy snow storm with potential accumulation.',
        iconName: 'CloudSnow',
        category: 'snow',
        gradientClass: 'from-slate-300 via-indigo-500 to-slate-800',
        bgDarkClass: 'bg-gradient-to-br from-slate-300/30 via-indigo-600/25 to-slate-900/20',
      };
    case 77:
      return {
        code,
        label: 'Snow Grains',
        description: 'Tiny ice pellets falling gently.',
        iconName: 'Snowflake',
        category: 'snow',
        gradientClass: 'from-cyan-400 via-slate-500 to-indigo-700',
        bgDarkClass: 'bg-gradient-to-br from-cyan-400/20 via-slate-500/15 to-indigo-800/10',
      };
    case 80:
    case 81:
    case 82:
      return {
        code,
        label: code === 82 ? 'Violent Rain Showers' : 'Rain Showers',
        description: 'Passing rain showers with sudden bursts of rain.',
        iconName: 'CloudRain',
        category: 'rain',
        gradientClass: 'from-blue-500 via-indigo-600 to-cyan-800',
        bgDarkClass: 'bg-gradient-to-br from-blue-500/20 via-indigo-600/15 to-cyan-800/10',
      };
    case 85:
    case 86:
      return {
        code,
        label: 'Snow Showers',
        description: 'Intermittent snow showers.',
        iconName: 'CloudSnow',
        category: 'snow',
        gradientClass: 'from-sky-400 via-indigo-600 to-slate-800',
        bgDarkClass: 'bg-gradient-to-br from-sky-400/20 via-indigo-600/15 to-slate-800/10',
      };
    case 95:
      return {
        code,
        label: 'Thunderstorm',
        description: 'Thunderstorm with lightning and gusty winds.',
        iconName: 'CloudLightning',
        category: 'thunderstorm',
        gradientClass: 'from-amber-600 via-purple-800 to-slate-950',
        bgDarkClass: 'bg-gradient-to-br from-amber-600/30 via-purple-900/25 to-slate-950/20',
      };
    case 96:
    case 99:
      return {
        code,
        label: 'Thunderstorm with Hail',
        description: 'Severe thunderstorm accompanied by hail.',
        iconName: 'CloudLightning',
        category: 'thunderstorm',
        gradientClass: 'from-purple-700 via-slate-800 to-zinc-950',
        bgDarkClass: 'bg-gradient-to-br from-purple-800/30 via-slate-800/25 to-zinc-950/20',
      };
    default:
      return {
        code,
        label: 'Variable Weather',
        description: 'Mixed atmospheric conditions.',
        iconName: 'Cloud',
        category: 'cloudy',
        gradientClass: 'from-blue-400 via-slate-500 to-zinc-700',
        bgDarkClass: 'bg-gradient-to-br from-blue-400/20 via-slate-500/15 to-zinc-700/10',
      };
  }
}

/**
 * Searches city names using Open-Meteo Geocoding API.
 */
export async function searchCities(query: string): Promise<LocationData[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(trimmed)}&count=8&language=en&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding request failed with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    return [];
  }

  return data.results as LocationData[];
}

/**
 * Fetches comprehensive weather forecast data from Open-Meteo API.
 */
export async function fetchWeatherData(
  latitude: number,
  longitude: number,
  unitSystem: UnitSystem = 'metric'
): Promise<WeatherApiResponse> {
  const tempUnit = unitSystem === 'imperial' ? 'fahrenheit' : 'celsius';
  const windUnit = unitSystem === 'imperial' ? 'mph' : 'kmh';
  const precipUnit = unitSystem === 'imperial' ? 'inch' : 'mm';

  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    timezone: 'auto',
    temperature_unit: tempUnit,
    wind_speed_unit: windUnit,
    precipitation_unit: precipUnit,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m'
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'rain',
      'weather_code',
      'pressure_msl',
      'cloud_cover',
      'visibility',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'rain_sum',
      'showers_sum',
      'snowfall_sum',
      'precipitation_hours',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_gusts_10m_max',
      'wind_direction_10m_dominant'
    ].join(',')
  });

  const response = await fetch(`${FORECAST_API_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Weather API error (${response.status}): ${response.statusText}`);
  }

  const data: WeatherApiResponse = await response.json();
  return data;
}

/**
 * Attempts reverse geocoding via Open-Meteo or BigDataCloud free API
 */
export async function reverseGeocode(latitude: number, longitude: number): Promise<LocationData> {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    if (res.ok) {
      const data = await res.json();
      const city = data.city || data.locality || data.principalSubdivision || 'Current Location';
      const country = data.countryName || '';
      const admin = data.principalSubdivision || '';

      return {
        id: Math.floor(latitude * 1000 + longitude * 1000),
        name: city,
        latitude,
        longitude,
        country,
        admin1: admin,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'auto',
      };
    }
  } catch (err) {
    console.warn('Reverse geocode fallback used:', err);
  }

  return {
    id: 1,
    name: 'Current Location',
    latitude,
    longitude,
    country: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'auto',
  };
}

/**
 * Generates smart planning recommendations (umbrella, travel safety, outfit layers, outdoor activity scores)
 */
export function generatePlanningRecommendations(
  weather: WeatherApiResponse,
  unitSystem: UnitSystem
): PlanningRecommendations {
  const current = weather.current;
  const todayDaily = weather.daily;
  const tempC = unitSystem === 'imperial' ? ((current.temperature_2m - 32) * 5) / 9 : current.temperature_2m;
  const windKmH = unitSystem === 'imperial' ? current.wind_speed_10m * 1.60934 : current.wind_speed_10m;
  const precipProb = todayDaily.precipitation_probability_max?.[0] ?? 0;
  const precipSum = todayDaily.precipitation_sum?.[0] ?? 0;
  const maxUv = todayDaily.uv_index_max?.[0] ?? 0;
  const isSnow = [71, 73, 75, 77, 85, 86].includes(current.weather_code);
  const isThunder = [95, 96, 99].includes(current.weather_code);
  const isFog = [45, 48].includes(current.weather_code);

  // 1. UMBRELLA ADVICE
  let umbrella: PlanningRecommendations['umbrella'];
  if (isSnow) {
    umbrella = {
      needed: true,
      level: 'snow',
      title: 'Snowy Weather',
      description: 'Waterproof winter coat and umbrella or hood recommended for snow flurries.',
      rainProbMax: precipProb,
      precipSum,
    };
  } else if (precipProb >= 60 || precipSum >= 3 || current.precipitation > 0) {
    umbrella = {
      needed: true,
      level: 'high',
      title: 'Umbrella Essential ☔',
      description: `High precipitation chance (${precipProb}%) with ~${precipSum.toFixed(1)}${
        unitSystem === 'imperial' ? 'in' : 'mm'
      } expected today. Don't leave home without an umbrella!`,
      rainProbMax: precipProb,
      precipSum,
    };
  } else if (precipProb >= 35 || precipSum > 0.5) {
    umbrella = {
      needed: true,
      level: 'moderate',
      title: 'Keep Umbrella Handy ☂️',
      description: `Moderate chance of passing showers (${precipProb}%). Packing a portable umbrella is wise.`,
      rainProbMax: precipProb,
      precipSum,
    };
  } else {
    umbrella = {
      needed: false,
      level: 'none',
      title: 'No Umbrella Needed ☀️',
      description: `Low risk of rainfall (${precipProb}% max chance). Clear conditions expected.`,
      rainProbMax: precipProb,
      precipSum,
    };
  }

  // 2. OUTFIT GUIDE
  let outfit: PlanningRecommendations['outfit'];
  if (tempC < 0) {
    outfit = {
      title: 'Freezing Conditions 🧥',
      summary: 'Heavy thermal protection required.',
      thermalRating: 'Sub-Zero',
      items: ['Heavy Winter Parka', 'Thermal Base Layers', 'Insulated Gloves', 'Warm Beanie', 'Waterproof Boots'],
    };
  } else if (tempC < 10) {
    outfit = {
      title: 'Chilly & Crisp 🧥',
      summary: 'Layering is key for comfort.',
      thermalRating: 'Cold',
      items: ['Warm Coat or Jacket', 'Wool Sweater or Fleece', 'Long Pants', 'Scarf'],
    };
  } else if (tempC < 18) {
    outfit = {
      title: 'Mild & Cool 🧥',
      summary: 'Light outerwear recommended.',
      thermalRating: 'Mild',
      items: ['Light Jacket or Denim Coat', 'Cardigan or Hoodie', 'Comfortable Jeans/Pants'],
    };
  } else if (tempC < 25) {
    outfit = {
      title: 'Pleasant & Comfortable 👕',
      summary: 'Ideal spring/early summer weather.',
      thermalRating: 'Pleasant',
      items: ['T-Shirt or Cotton Shirt', 'Chinos or Shorts', 'Sunglasses', 'Light Trainers'],
    };
  } else {
    outfit = {
      title: 'Hot & Sunny ort',
      summary: 'Breathable, lightweight attire.',
      thermalRating: 'Warm / Hot',
      items: ['Breathable Linen / Shorts', 'Sun Hat & Sunglasses', 'SPF 50+ Sunscreen', 'Stay Hydrated'],
    };
  }

  // 3. TRAVEL & COMMUTE SAFETY
  let travel: PlanningRecommendations['travel'];
  const visibilityMeters = weather.hourly?.visibility?.[0] ?? 10000;
  const visKm = Number((visibilityMeters / 1000).toFixed(1));

  if (isThunder || windKmH > 50 || isFog || precipSum > 20) {
    travel = {
      status: 'Hazardous',
      title: 'Travel Caution Advised 🚨',
      description: isThunder
        ? 'Active thunderstorm alert! Delay high-speed travel if possible.'
        : isFog
        ? `Thick fog limiting visibility to ${visKm} km. Use fog lights.`
        : `Strong winds (${Math.round(windKmH)} km/h) and heavy precipitation. Drive with elevated care.`,
      visibilityKm: visKm,
      windSpeed: Math.round(windKmH),
      roadCondition: isSnow ? 'Icy / Snowy' : isThunder || precipSum > 10 ? 'Wet & Slippery' : 'Low Visibility',
    };
  } else if (precipProb > 40 || windKmH > 30) {
    travel = {
      status: 'Caution',
      title: 'Moderate Commute Impact ⚠️',
      description: `Passing showers or wind gusts (${Math.round(windKmH)} km/h) may slow down traffic.`,
      visibilityKm: visKm,
      windSpeed: Math.round(windKmH),
      roadCondition: 'Damp / Wet Surfaces',
    };
  } else {
    travel = {
      status: 'Safe',
      title: 'Optimal Travel Conditions ✅',
      description: 'Clear roads, excellent visibility, and light breeze. Smooth commuting ahead.',
      visibilityKm: visKm,
      windSpeed: Math.round(windKmH),
      roadCondition: 'Dry & Clear',
    };
  }

  // 4. UV INDEX
  let uv: PlanningRecommendations['uv'];
  if (maxUv >= 8) {
    uv = {
      level: 'Very High / Extreme ☀️',
      index: maxUv,
      advice: 'Avoid direct sun exposure between 11 AM - 4 PM. Apply SPF 50+ every 2 hours and wear wide-brim hat.',
    };
  } else if (maxUv >= 5) {
    uv = {
      level: 'Moderate / High ⛅',
      index: maxUv,
      advice: 'Sun protection required. Wear UV-blocking sunglasses and apply SPF 30+ sunscreen outdoors.',
    };
  } else {
    uv = {
      level: 'Low 🌤️',
      index: maxUv,
      advice: 'Minimal UV protection required. Safe for extended outdoor exposure.',
    };
  }

  // 5. OUTDOOR ACTIVITIES SCORES
  const calculateActivityScores = (): ActivityRating[] => {
    // Running/Jogging
    let runScore = 100;
    if (tempC < 5 || tempC > 28) runScore -= 30;
    if (precipProb > 50) runScore -= 35;
    if (windKmH > 30) runScore -= 20;
    if (isThunder || isSnow) runScore -= 40;
    runScore = Math.max(10, Math.min(100, runScore));

    // Cycling
    let cycleScore = 100;
    if (windKmH > 25) cycleScore -= 40;
    if (precipProb > 40) cycleScore -= 35;
    if (tempC < 8 || tempC > 32) cycleScore -= 20;
    if (isThunder) cycleScore = 10;
    cycleScore = Math.max(10, Math.min(100, cycleScore));

    // Stargazing / Astronomy
    let starScore = 100;
    const cloudCover = current.cloud_cover ?? 0;
    starScore -= cloudCover * 0.8;
    if (current.is_day) starScore = 15;
    if (precipProb > 30) starScore -= 30;
    starScore = Math.max(10, Math.min(100, starScore));

    // Hiking & Nature Trails
    let hikeScore = 100;
    if (precipProb > 50) hikeScore -= 40;
    if (tempC < 2 || tempC > 30) hikeScore -= 25;
    if (windKmH > 35) hikeScore -= 25;
    if (isThunder) hikeScore = 10;
    hikeScore = Math.max(10, Math.min(100, hikeScore));

    // Outdoor Dining / Picnic
    let picnicScore = 100;
    if (tempC < 16 || tempC > 30) picnicScore -= 30;
    if (precipProb > 25) picnicScore -= 40;
    if (windKmH > 20) picnicScore -= 25;
    picnicScore = Math.max(10, Math.min(100, picnicScore));

    // Outdoor Photography
    let photoScore = 90;
    if (isThunder) photoScore = 30;
    if (current.weather_code === 0 || current.weather_code === 1 || current.weather_code === 2) photoScore = 95;
    if (isFog) photoScore = 85; // fog creates moody photos!

    const getStatus = (score: number): ActivityRating['status'] => {
      if (score >= 80) return 'Excellent';
      if (score >= 60) return 'Good';
      if (score >= 40) return 'Fair';
      return 'Poor';
    };

    return [
      {
        id: 'running',
        title: 'Running & Jogging',
        category: 'Fitness',
        score: Math.round(runScore),
        status: getStatus(runScore),
        icon: 'Footprints',
        tip: runScore > 75 ? 'Great conditions for cardio outdoors!' : 'Dress appropriately for wind/rain.',
        details: `Temp: ${current.temperature_2m.toFixed(1)}° | Wind: ${Math.round(current.wind_speed_10m)} | Rain Risk: ${precipProb}%`,
      },
      {
        id: 'cycling',
        title: 'Cycling & Biking',
        category: 'Sports',
        score: Math.round(cycleScore),
        status: getStatus(cycleScore),
        icon: 'Bike',
        tip: windKmH > 25 ? 'Caution: Crosswinds along open routes.' : 'Smooth ride conditions.',
        details: `Wind Speed: ${Math.round(current.wind_speed_10m)} | Gusts: ${Math.round(current.wind_gusts_10m)}`,
      },
      {
        id: 'hiking',
        title: 'Hiking & Trails',
        category: 'Outdoors',
        score: Math.round(hikeScore),
        status: getStatus(hikeScore),
        icon: 'Mountain',
        tip: hikeScore > 70 ? 'Ideal trail conditions.' : 'Check trail dampness and pack rain gear.',
        details: `Humidity: ${current.relative_humidity_2m}% | Precipitation Chance: ${precipProb}%`,
      },
      {
        id: 'picnic',
        title: 'Outdoor Dining & Picnic',
        category: 'Leisure',
        score: Math.round(picnicScore),
        status: getStatus(picnicScore),
        icon: 'Utensils',
        tip: picnicScore > 75 ? 'Perfect weather for outdoor seating.' : 'Consider sheltered or indoor dining.',
        details: `Cloud Cover: ${current.cloud_cover}% | Sun: ${current.is_day ? 'Daytime' : 'Night'}`,
      },
      {
        id: 'photography',
        title: 'Outdoor Photography',
        category: 'Creative',
        score: Math.round(photoScore),
        status: getStatus(photoScore),
        icon: 'Camera',
        tip: isFog ? 'Dramatic fog lighting opportunity!' : 'Natural soft lighting available.',
        details: `Visibility: ${visKm} km | WMO Condition: ${current.weather_code}`,
      },
      {
        id: 'stargazing',
        title: 'Night Stargazing',
        category: 'Astronomy',
        score: Math.round(starScore),
        status: getStatus(starScore),
        icon: 'Sparkles',
        tip: current.is_day ? 'Wait for twilight after sunset.' : cloudCover < 20 ? 'Crystal clear night sky!' : 'Clouds obscuring stars.',
        details: `Cloud Cover: ${current.cloud_cover}% | Nighttime: ${!current.is_day ? 'Yes' : 'No'}`,
      },
    ];
  };

  return {
    umbrella,
    outfit,
    travel,
    uv,
    activities: calculateActivityScores(),
  };
}

/**
 * Default popular cities for instant selection
 */
export const POPULAR_CITIES: LocationData[] = [
  { id: 2643743, name: 'London', latitude: 51.50853, longitude: -0.12574, country: 'United Kingdom', admin1: 'England', timezone: 'Europe/London' },
  { id: 5128581, name: 'New York', latitude: 40.71427, longitude: -74.00597, country: 'United States', admin1: 'New York', timezone: 'America/New_York' },
  { id: 1850147, name: 'Tokyo', latitude: 35.6895, longitude: 139.69171, country: 'Japan', admin1: 'Tokyo', timezone: 'Asia/Tokyo' },
  { id: 2988507, name: 'Paris', latitude: 48.85341, longitude: 2.3488, country: 'France', admin1: 'Île-de-France', timezone: 'Europe/Paris' },
  { id: 5368361, name: 'Los Angeles', latitude: 34.05223, longitude: -118.24368, country: 'United States', admin1: 'California', timezone: 'America/Los_Angeles' },
  { id: 2147714, name: 'Sydney', latitude: -33.86785, longitude: 151.20732, country: 'Australia', admin1: 'New South Wales', timezone: 'Australia/Sydney' },
  { id: 1275339, name: 'Mumbai', latitude: 19.07283, longitude: 72.88261, country: 'India', admin1: 'Maharashtra', timezone: 'Asia/Kolkata' },
];
