import React, { useState } from 'react';
import {
  Calendar,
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
  Droplets,
  Wind,
  Sunrise,
  Sunset,
  ChevronDown,
  ChevronUp,
  CloudSunRain
} from 'lucide-react';
import { DailyWeather, UnitSystem } from '../types/weather';
import { getWeatherConditionInfo } from '../services/weatherService';

interface DailyForecastProps {
  daily: DailyWeather;
  unitSystem: UnitSystem;
  timezone: string;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({
  daily,
  unitSystem,
  timezone,
}) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const tempSymbol = unitSystem === 'imperial' ? '°F' : '°C';
  const speedSymbol = unitSystem === 'imperial' ? 'mph' : 'km/h';
  const precipSymbol = unitSystem === 'imperial' ? 'in' : 'mm';

  // Calculate global min and max temperature across all 7 days for relative progress bar scaling
  const allMax = Math.max(...(daily.temperature_2m_max || [30]));
  const allMin = Math.min(...(daily.temperature_2m_min || [0]));
  const tempRange = Math.max(1, allMax - allMin);

  // Weather icon selector
  const renderWeatherIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-6 h-6 text-amber-400" />;
      case 'SunMedium':
        return <Sun className="w-6 h-6 text-amber-300" />;
      case 'CloudSun':
        return <CloudSun className="w-6 h-6 text-amber-300" />;
      case 'CloudMoon':
        return <CloudMoon className="w-6 h-6 text-indigo-300" />;
      case 'CloudDrizzle':
        return <CloudDrizzle className="w-6 h-6 text-teal-300" />;
      case 'CloudRain':
        return <CloudRain className="w-6 h-6 text-blue-400" />;
      case 'CloudRainWind':
        return <CloudSunRain className="w-6 h-6 text-cyan-400" />;
      case 'Snowflake':
        return <Snowflake className="w-6 h-6 text-sky-200" />;
      case 'CloudSnow':
        return <CloudSnow className="w-6 h-6 text-sky-300" />;
      case 'CloudLightning':
        return <CloudLightning className="w-6 h-6 text-amber-400" />;
      case 'CloudFog':
        return <CloudFog className="w-6 h-6 text-slate-300" />;
      default:
        return <Cloud className="w-6 h-6 text-slate-300" />;
    }
  };

  const daysList = (daily.time || []).map((timeStr, index) => {
    let dayName = 'Day';
    let formattedDate = timeStr;

    try {
      const date = new Date(timeStr);
      const isToday = index === 0;
      dayName = isToday
        ? 'Today'
        : date.toLocaleDateString('en-US', { weekday: 'short', timeZone: timezone || 'UTC' });
      formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: timezone || 'UTC',
      });
    } catch {
      dayName = `Day ${index + 1}`;
    }

    const code = daily.weather_code?.[index] ?? 0;
    const cond = getWeatherConditionInfo(code, 1);
    const max = Math.round(daily.temperature_2m_max?.[index] ?? 0);
    const min = Math.round(daily.temperature_2m_min?.[index] ?? 0);
    const rainProb = daily.precipitation_probability_max?.[index] ?? 0;
    const rainSum = daily.precipitation_sum?.[index] ?? 0;
    const uvMax = daily.uv_index_max?.[index] ?? 0;
    const windMax = Math.round(daily.wind_speed_10m_max?.[index] ?? 0);

    // Calculate bar position percentages
    const leftPercent = Math.max(0, Math.min(100, ((min - allMin) / tempRange) * 100));
    const widthPercent = Math.max(5, Math.min(100, ((max - min) / tempRange) * 100));

    return {
      index,
      dayName,
      formattedDate,
      code,
      cond,
      max,
      min,
      rainProb,
      rainSum,
      uvMax,
      windMax,
      leftPercent,
      widthPercent,
      sunrise: daily.sunrise?.[index],
      sunset: daily.sunset?.[index],
    };
  });

  return (
    <div className="bg-[#141417] border border-[#2a2a2d] rounded-sm p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-sm bg-[#0a0a0c] text-[#c5a47e] border border-[#c5a47e]/40">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-serif italic font-normal text-[#e0e0e0]">7-Day Forecast</h3>
            <p className="text-xs text-[#8a8a8d]">Extended weekly outlook & thermal ranges</p>
          </div>
        </div>
      </div>

      {/* Days List */}
      <div className="space-y-3">
        {daysList.map((d) => {
          const isExpanded = expandedDay === d.index;
          return (
            <div
              key={d.index}
              className={`rounded-sm border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? 'bg-[#1e1e21] border-[#c5a47e]/50 shadow-lg'
                  : 'bg-[#0a0a0c] border-[#2a2a2d] hover:border-[#c5a47e]/40'
              }`}
            >
              <div
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                onClick={() => setExpandedDay(isExpanded ? null : d.index)}
              >
                {/* Day Name & Date */}
                <div className="w-28 shrink-0 flex sm:flex-col justify-between sm:justify-start items-center sm:items-start">
                  <span className="font-bold text-base text-[#e0e0e0]">{d.dayName}</span>
                  <span className="text-xs text-[#8a8a8d]">{d.formattedDate}</span>
                </div>

                {/* Icon & Weather Condition */}
                <div className="flex items-center gap-3 w-48 shrink-0">
                  <div className="p-1.5 rounded-xs bg-[#141417] border border-[#2a2a2d]">
                    {renderWeatherIcon(d.cond.iconName)}
                  </div>
                  <div className="truncate">
                    <div className="text-sm font-semibold text-[#e0e0e0] truncate">{d.cond.label}</div>
                    {d.rainProb > 20 && (
                      <div className="text-xs text-[#c5a47e] flex items-center gap-1 font-medium">
                        <Droplets className="w-3 h-3" />
                        <span>{d.rainProb}% rain</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Min/Max Temperature Visual Bar */}
                <div className="flex-1 flex items-center gap-3 min-w-[180px]">
                  <span className="text-xs font-bold text-[#8a8a8d] w-8 text-right font-mono">{d.min}{tempSymbol}</span>

                  <div className="relative flex-1 h-1.5 bg-[#141417] rounded-xs border border-[#2a2a2d] overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-xs bg-[#c5a47e]"
                      style={{
                        left: `${d.leftPercent}%`,
                        width: `${d.widthPercent}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-bold text-[#e0e0e0] w-8 font-mono">{d.max}{tempSymbol}</span>
                </div>

                <button type="button" className="text-[#8a8a8d] hover:text-white shrink-0 self-end sm:self-center">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Expanded Day Details */}
              {isExpanded && (
                <div className="px-5 pb-4 pt-2 border-t border-[#2a2a2d] bg-[#141417] text-xs text-[#8a8a8d] grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-2.5 rounded-xs bg-[#0a0a0c] border border-[#2a2a2d]">
                    <div className="text-[#8a8a8d] mb-1 flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-[#c5a47e]" /> Rain Volume
                    </div>
                    <div className="font-bold text-sm text-[#e0e0e0]">{d.rainSum.toFixed(1)} {precipSymbol}</div>
                    <div className="text-[10px] text-[#8a8a8d]">{d.rainProb}% peak probability</div>
                  </div>

                  <div className="p-2.5 rounded-xs bg-[#0a0a0c] border border-[#2a2a2d]">
                    <div className="text-[#8a8a8d] mb-1 flex items-center gap-1">
                      <Wind className="w-3.5 h-3.5 text-[#c5a47e]" /> Max Wind Speed
                    </div>
                    <div className="font-bold text-sm text-[#e0e0e0]">{d.windMax} {speedSymbol}</div>
                    <div className="text-[10px] text-[#8a8a8d]">Peak wind gusts</div>
                  </div>

                  <div className="p-2.5 rounded-xs bg-[#0a0a0c] border border-[#2a2a2d]">
                    <div className="text-[#8a8a8d] mb-1 flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-[#c5a47e]" /> Max UV Index
                    </div>
                    <div className="font-bold text-sm text-[#e0e0e0]">{d.uvMax}</div>
                    <div className="text-[10px] text-[#8a8a8d]">{d.uvMax >= 6 ? 'Sun protection recommended' : 'Low risk'}</div>
                  </div>

                  <div className="p-2.5 rounded-xs bg-[#0a0a0c] border border-[#2a2a2d]">
                    <div className="text-[#8a8a8d] mb-1 flex items-center gap-1">
                      <Sunrise className="w-3.5 h-3.5 text-[#c5a47e]" /> Sun Window
                    </div>
                    <div className="font-semibold text-[#e0e0e0]">
                      {d.sunrise ? new Date(d.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}
                    </div>
                    <div className="text-[10px] text-[#8a8a8d]">
                      Sunset: {d.sunset ? new Date(d.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
