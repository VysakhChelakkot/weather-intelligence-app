export type UnitSystem = 'metric' | 'imperial';

export interface LocationData {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string;
  admin2?: string;
  country?: string;
  timezone: string;
  population?: number;
}

export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weather_code: number;
  cloud_cover: number;
  pressure_msl: number;
  surface_pressure: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  dew_point_2m: number[];
  apparent_temperature: number[];
  precipitation_probability: number[];
  precipitation: number[];
  rain: number[];
  weather_code: number[];
  pressure_msl: number[];
  cloud_cover: number[];
  visibility: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  uv_index: number[];
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max: number[];
  apparent_temperature_min: number[];
  sunrise: string[];
  sunset: string[];
  uv_index_max: number[];
  precipitation_sum: number[];
  rain_sum: number[];
  showers_sum: number[];
  snowfall_sum: number[];
  precipitation_hours: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
  wind_gusts_10m_max: number[];
  wind_direction_10m_dominant: number[];
}

export interface WeatherUnits {
  temperature_2m: string;
  apparent_temperature: string;
  wind_speed_10m: string;
  precipitation: string;
  pressure_msl: string;
  visibility: string;
}

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: Record<string, string>;
  current: CurrentWeather;
  hourly_units: Record<string, string>;
  hourly: HourlyWeather;
  daily_units: Record<string, string>;
  daily: DailyWeather;
}

export interface WeatherConditionInfo {
  code: number;
  label: string;
  description: string;
  iconName: string;
  category: 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm';
  gradientClass: string;
  bgDarkClass: string;
}

export interface ActivityRating {
  id: string;
  title: string;
  category: string;
  score: number; // 0 - 100
  status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  icon: string;
  tip: string;
  details: string;
}

export interface PlanningRecommendations {
  umbrella: {
    needed: boolean;
    level: 'none' | 'low' | 'moderate' | 'high' | 'snow';
    title: string;
    description: string;
    rainProbMax: number;
    precipSum: number;
  };
  outfit: {
    title: string;
    summary: string;
    items: string[];
    thermalRating: string;
  };
  travel: {
    status: 'Safe' | 'Caution' | 'Hazardous';
    title: string;
    description: string;
    visibilityKm: number;
    windSpeed: number;
    roadCondition: string;
  };
  uv: {
    level: string;
    index: number;
    advice: string;
  };
  activities: ActivityRating[];
}

export interface FavoriteCity {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
}
