import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { Thermometer, CloudRain, Wind, Clock } from 'lucide-react';
import { HourlyWeather, UnitSystem } from '../types/weather';
import { getWeatherConditionInfo } from '../services/weatherService';

interface HourlyForecastChartProps {
  hourly: HourlyWeather;
  unitSystem: UnitSystem;
  timezone: string;
}

type MetricType = 'temperature' | 'precipitation' | 'wind';

export const HourlyForecastChart: React.FC<HourlyForecastChartProps> = ({
  hourly,
  unitSystem,
  timezone,
}) => {
  const [activeMetric, setActiveMetric] = useState<MetricType>('temperature');

  const tempUnit = unitSystem === 'imperial' ? '°F' : '°C';
  const speedUnit = unitSystem === 'imperial' ? 'mph' : 'km/h';

  // Process first 24 hours of forecast
  const chartData = (hourly.time || []).slice(0, 24).map((timeStr, index) => {
    let formattedHour = `${index}:00`;
    try {
      const date = new Date(timeStr);
      formattedHour = date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: timezone || 'UTC',
      });
    } catch {
      formattedHour = `${index}:00`;
    }

    const code = hourly.weather_code?.[index] ?? 0;
    const cond = getWeatherConditionInfo(code, 1);

    return {
      hour: formattedHour,
      fullTime: timeStr,
      temp: Math.round(hourly.temperature_2m?.[index] ?? 0),
      feelsLike: Math.round(hourly.apparent_temperature?.[index] ?? 0),
      precipProb: hourly.precipitation_probability?.[index] ?? 0,
      precipMm: hourly.precipitation?.[index] ?? 0,
      windSpeed: Math.round(hourly.wind_speed_10m?.[index] ?? 0),
      conditionLabel: cond.label,
    };
  });

  return (
    <div className="bg-[#141417] border border-[#2a2a2d] rounded-sm p-6 shadow-xl">
      
      {/* Top Header & Metric Selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-sm bg-[#0a0a0c] text-[#c5a47e] border border-[#c5a47e]/40">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-serif italic font-normal text-[#e0e0e0]">24-Hour Hourly Forecast</h3>
            <p className="text-xs text-[#8a8a8d]">Hourly trend predictions for the upcoming 24 hours</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-[#0a0a0c] p-1 rounded-sm border border-[#2a2a2d] text-xs self-start sm:self-auto">
          <button
            type="button"
            id="tab-temp"
            onClick={() => setActiveMetric('temperature')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs font-semibold transition-all ${
              activeMetric === 'temperature'
                ? 'bg-[#c5a47e] text-[#0a0a0c] font-bold shadow-sm'
                : 'text-[#8a8a8d] hover:text-[#e0e0e0]'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>Temp ({tempUnit})</span>
          </button>

          <button
            type="button"
            id="tab-precip"
            onClick={() => setActiveMetric('precipitation')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs font-semibold transition-all ${
              activeMetric === 'precipitation'
                ? 'bg-[#c5a47e] text-[#0a0a0c] font-bold shadow-sm'
                : 'text-[#8a8a8d] hover:text-[#e0e0e0]'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>Rain Risk (%)</span>
          </button>

          <button
            type="button"
            id="tab-wind"
            onClick={() => setActiveMetric('wind')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs font-semibold transition-all ${
              activeMetric === 'wind'
                ? 'bg-[#c5a47e] text-[#0a0a0c] font-bold shadow-sm'
                : 'text-[#8a8a8d] hover:text-[#e0e0e0]'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Wind ({speedUnit})</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c5a47e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#c5a47e" stopOpacity={0.0} />
              </linearGradient>

              <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c5a47e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#c5a47e" stopOpacity={0.0} />
              </linearGradient>

              <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c5a47e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#c5a47e" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2d" opacity={0.6} vertical={false} />

            <XAxis
              dataKey="hour"
              stroke="#8a8a8d"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#2a2a2d' }}
              dy={5}
            />

            <YAxis
              stroke="#8a8a8d"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              unit={activeMetric === 'temperature' ? tempUnit : activeMetric === 'precipitation' ? '%' : ''}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-[#0a0a0c] border border-[#2a2a2d] rounded-sm p-3 shadow-2xl text-xs space-y-1.5 text-[#e0e0e0]">
                      <div className="font-bold text-[#c5a47e] border-b border-[#2a2a2d] pb-1 flex justify-between gap-4">
                        <span>{data.hour}</span>
                        <span className="text-[#8a8a8d] font-normal">{data.conditionLabel}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8a8a8d]">Temperature:</span>
                        <span className="font-bold">{data.temp}{tempUnit}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8a8a8d]">Feels Like:</span>
                        <span>{data.feelsLike}{tempUnit}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8a8a8d]">Precip Chance:</span>
                        <span className="text-[#c5a47e] font-semibold">{data.precipProb}%</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#8a8a8d]">Wind Speed:</span>
                        <span className="text-[#e0e0e0]">{data.windSpeed} {speedUnit}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            {activeMetric === 'temperature' && (
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#c5a47e"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#tempGradient)"
                name="Temperature"
              />
            )}

            {activeMetric === 'precipitation' && (
              <Area
                type="monotone"
                dataKey="precipProb"
                stroke="#c5a47e"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#precipGradient)"
                name="Rain Probability"
              />
            )}

            {activeMetric === 'wind' && (
              <Area
                type="monotone"
                dataKey="windSpeed"
                stroke="#c5a47e"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#windGradient)"
                name="Wind Speed"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
