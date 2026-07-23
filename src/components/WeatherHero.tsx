import React from 'react';
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Snowflake,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Navigation,
  CloudSunRain,
  Sparkles,
  MapPin,
  Clock,
  Thermometer
} from 'lucide-react';
import { WeatherApiResponse, LocationData, UnitSystem } from '../types/weather';
import { getWeatherConditionInfo } from '../services/weatherService';

interface WeatherHeroProps {
  weather: WeatherApiResponse;
  location: LocationData;
  unitSystem: UnitSystem;
}

export const WeatherHero: React.FC<WeatherHeroProps> = ({
  weather,
  location,
  unitSystem,
}) => {
  const current = weather.current;
  const todayDaily = weather.daily;
  const condition = getWeatherConditionInfo(current.weather_code, current.is_day);

  // Temperature units & symbols
  const tempSymbol = unitSystem === 'imperial' ? '°F' : '°C';
  const speedSymbol = unitSystem === 'imperial' ? 'mph' : 'km/h';
  const precipSymbol = unitSystem === 'imperial' ? 'in' : 'mm';

  // Format local date and time using timezone from weather API response
  const formatCityLocalTime = () => {
    try {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: weather.timezone || location.timezone || 'UTC',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      return new Intl.DateTimeFormat('en-US', options).format(new Date());
    } catch {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  // Weather icon mapping function
  const renderWeatherIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className={`${className} text-amber-400 animate-spin-slow`} />;
      case 'Moon':
        return <Moon className={`${className} text-indigo-300`} />;
      case 'SunMedium':
        return <Sun className={`${className} text-amber-300`} />;
      case 'MoonStar':
        return <CloudMoon className={`${className} text-indigo-200`} />;
      case 'CloudSun':
        return <CloudSun className={`${className} text-amber-300`} />;
      case 'CloudMoon':
        return <CloudMoon className={`${className} text-indigo-300`} />;
      case 'CloudDrizzle':
        return <CloudDrizzle className={`${className} text-teal-300`} />;
      case 'CloudRain':
        return <CloudRain className={`${className} text-blue-400`} />;
      case 'CloudRainWind':
        return <CloudSunRain className={`${className} text-cyan-400`} />;
      case 'Snowflake':
        return <Snowflake className={`${className} text-sky-200 animate-pulse`} />;
      case 'CloudSnow':
        return <CloudSnow className={`${className} text-sky-300`} />;
      case 'CloudLightning':
        return <CloudLightning className={`${className} text-amber-400 animate-pulse`} />;
      case 'CloudFog':
        return <CloudFog className={`${className} text-slate-300`} />;
      default:
        return <Cloud className={`${className} text-slate-300`} />;
    }
  };

  // Format sunrise / sunset ISO times
  const formatSunTime = (isoString?: string) => {
    if (!isoString) return '--:--';
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: weather.timezone || 'UTC',
      });
    } catch {
      return '--:--';
    }
  };

  const sunriseTime = formatSunTime(todayDaily.sunrise?.[0]);
  const sunsetTime = formatSunTime(todayDaily.sunset?.[0]);

  // Today High and Low
  const maxTemp = todayDaily.temperature_2m_max?.[0] ?? current.temperature_2m;
  const minTemp = todayDaily.temperature_2m_min?.[0] ?? current.temperature_2m;

  // Visibility conversion (Open-Meteo returns meters)
  const visMeters = weather.hourly?.visibility?.[0] ?? 10000;
  const visFormatted =
    unitSystem === 'imperial'
      ? `${(visMeters / 1609.34).toFixed(1)} mi`
      : `${(visMeters / 1000).toFixed(1)} km`;

  return (
    <div className="relative overflow-hidden rounded-sm border border-[#2a2a2d] shadow-2xl bg-[#141417] text-[#e0e0e0] transition-all duration-300">
      
      {/* Dynamic Background Glow */}
      <div
        className={`absolute inset-0 opacity-20 blur-3xl pointer-events-none transition-all duration-700 ${condition.bgDarkClass}`}
      />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        
        {/* Top Location Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-[#c5a47e] text-xs uppercase tracking-widest font-semibold mb-1">
              <MapPin className="w-3.5 h-3.5 text-[#c5a47e]" />
              <span>
                {[location.admin1, location.country].filter(Boolean).join(', ')}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic font-normal tracking-tight text-[#e0e0e0] flex items-center gap-3">
              {location.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[#8a8a8d] bg-[#0a0a0c] border border-[#2a2a2d] px-4 py-2 rounded-sm backdrop-blur-md self-start sm:self-auto text-xs sm:text-sm">
            <Clock className="w-4 h-4 text-[#c5a47e]" />
            <span>Local Time:</span>
            <span className="font-semibold text-[#e0e0e0] font-mono">{formatCityLocalTime()}</span>
          </div>
        </div>

        {/* Main Temperature & Condition Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
          
          {/* Left: Giant Temp Display */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="p-4 rounded-sm bg-[#0a0a0c] border border-[#2a2a2d] shadow-inner flex items-center justify-center shrink-0">
              {renderWeatherIcon(condition.iconName, 'w-20 h-20 sm:w-24 sm:h-24')}
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl sm:text-7xl lg:text-8xl font-serif font-light tracking-tight text-[#e0e0e0]">
                  {Math.round(current.temperature_2m)}
                </span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-[#c5a47e]">
                  {tempSymbol}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm sm:text-base font-medium">
                <span className="text-[#8a8a8d]">
                  Feels like{' '}
                  <strong className="text-[#e0e0e0] font-semibold">
                    {Math.round(current.apparent_temperature)}{tempSymbol}
                  </strong>
                </span>
                <span className="text-[#2a2a2d]">•</span>
                <span className="text-[#c5a47e] flex items-center gap-1 font-semibold">
                  H: {Math.round(maxTemp)}{tempSymbol}
                </span>
                <span className="text-[#8a8a8d] flex items-center gap-1 font-semibold">
                  L: {Math.round(minTemp)}{tempSymbol}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="px-3 py-1 rounded-xs text-xs font-semibold bg-[#0a0a0c] border border-[#c5a47e]/40 text-[#c5a47e] uppercase tracking-widest">
                  {condition.label}
                </span>
                <span className="text-xs text-[#8a8a8d] hidden sm:inline">
                  {condition.description}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Sun Arc & Key Quick Metrics */}
          <div className="lg:col-span-5 bg-[#0a0a0c] border border-[#2a2a2d] rounded-sm p-5">
            <div className="text-[10px] font-semibold text-[#8a8a8d] uppercase tracking-widest mb-4 flex items-center justify-between">
              <span>Daylight Schedule</span>
              <Sparkles className="w-3.5 h-3.5 text-[#c5a47e]" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-[#141417] p-3 rounded-sm border border-[#2a2a2d]">
                <Sunrise className="w-7 h-7 text-[#c5a47e] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#8a8a8d]">Sunrise</div>
                  <div className="text-sm font-bold text-[#e0e0e0]">{sunriseTime}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#141417] p-3 rounded-sm border border-[#2a2a2d]">
                <Sunset className="w-7 h-7 text-[#c5a47e]/80 shrink-0" />
                <div>
                  <div className="text-[11px] text-[#8a8a8d]">Sunset</div>
                  <div className="text-sm font-bold text-[#e0e0e0]">{sunsetTime}</div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#2a2a2d] text-xs text-[#8a8a8d] flex justify-between items-center">
              <span>Day Length</span>
              <span className="font-semibold text-[#e0e0e0]">
                {todayDaily.precipitation_hours?.[0] !== undefined
                  ? `${todayDaily.precipitation_hours[0]} hrs rain risk`
                  : 'Normal daytime window'}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Atmospheric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          {/* Wind Speed & Direction */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Wind</span>
              <Wind className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0] flex items-center gap-1.5">
                <span>{Math.round(current.wind_speed_10m)}</span>
                <span className="text-xs text-[#8a8a8d] font-normal">{speedSymbol}</span>
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1 flex items-center gap-1">
                <Navigation
                  className="w-3 h-3 text-[#c5a47e] inline-block"
                  style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
                />
                <span>Gusts: {Math.round(current.wind_gusts_10m)} {speedSymbol}</span>
              </div>
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Humidity</span>
              <Droplets className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0]">
                {current.relative_humidity_2m}%
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1">
                Dew point: {weather.hourly?.dew_point_2m?.[0] ?? '--'}{tempSymbol}
              </div>
            </div>
          </div>

          {/* UV Index */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">UV Index</span>
              <Sun className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0] flex items-center gap-2">
                <span>{todayDaily.uv_index_max?.[0] ?? 0}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-xs bg-[#141417] border border-[#2a2a2d] text-[#c5a47e] font-medium">
                  {(todayDaily.uv_index_max?.[0] ?? 0) >= 8 ? 'Very High' : (todayDaily.uv_index_max?.[0] ?? 0) >= 5 ? 'Moderate' : 'Low'}
                </span>
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1">Max daily exposure</div>
            </div>
          </div>

          {/* Pressure */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Pressure</span>
              <Gauge className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0]">
                {Math.round(current.pressure_msl)} <span className="text-xs text-[#8a8a8d] font-normal">hPa</span>
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1">Sea level pressure</div>
            </div>
          </div>

          {/* Visibility */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Visibility</span>
              <Eye className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0]">
                {visFormatted}
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1">
                {visMeters >= 10000 ? 'Clear distance' : 'Fog / mist haze'}
              </div>
            </div>
          </div>

          {/* Cloud Cover */}
          <div className="bg-[#0a0a0c] border border-[#2a2a2d] p-4 rounded-sm flex flex-col justify-between hover:border-[#c5a47e]/50 transition-colors">
            <div className="flex items-center justify-between text-[#8a8a8d] mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider">Cloud Cover</span>
              <Cloud className="w-4 h-4 text-[#c5a47e]" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#e0e0e0]">
                {current.cloud_cover}%
              </div>
              <div className="text-xs text-[#8a8a8d] mt-1">
                {current.cloud_cover > 80 ? 'Heavy overcast' : current.cloud_cover > 30 ? 'Partly cloudy' : 'Clear skies'}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
