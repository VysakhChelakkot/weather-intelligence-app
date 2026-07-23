import React, { useState, useEffect, useCallback } from 'react';
import { Loader2, RefreshCw, Sparkles, MapPin, Globe } from 'lucide-react';
import {
  WeatherApiResponse,
  LocationData,
  UnitSystem,
  PlanningRecommendations as PlanningData
} from './types/weather';
import {
  fetchWeatherData,
  reverseGeocode,
  generatePlanningRecommendations,
  POPULAR_CITIES
} from './services/weatherService';
import { Header } from './components/Header';
import { WeatherHero } from './components/WeatherHero';
import { PlanningRecommendations } from './components/PlanningRecommendations';
import { HourlyForecastChart } from './components/HourlyForecastChart';
import { DailyForecast } from './components/DailyForecast';
import { FavoritesBar } from './components/FavoritesBar';
import { ErrorMessage } from './components/ErrorMessage';

const DEFAULT_CITY: LocationData = POPULAR_CITIES[0]; // London

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<LocationData>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(null);
  const [planningData, setPlanningData] = useState<PlanningData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Unit system state persisted in localStorage
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(() => {
    const saved = localStorage.getItem('weather_unit_system');
    return (saved === 'imperial' || saved === 'metric') ? saved : 'metric';
  });

  // Favorite cities persisted in localStorage
  const [favorites, setFavorites] = useState<LocationData[]>(() => {
    try {
      const saved = localStorage.getItem('weather_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save unit system
  const handleToggleUnitSystem = (unit: UnitSystem) => {
    setUnitSystem(unit);
    localStorage.setItem('weather_unit_system', unit);
  };

  // Save favorites
  const handleToggleFavorite = (loc: LocationData) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.latitude === loc.latitude && f.longitude === loc.longitude);
      let next: LocationData[];
      if (exists) {
        next = prev.filter((f) => !(f.latitude === loc.latitude && f.longitude === loc.longitude));
      } else {
        next = [...prev, loc];
      }
      localStorage.setItem('weather_favorites', JSON.stringify(next));
      return next;
    });
  };

  // Fetch weather data for a location
  const loadWeatherData = useCallback(
    async (loc: LocationData, units: UnitSystem = unitSystem) => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchWeatherData(loc.latitude, loc.longitude, units);
        setWeatherData(data);

        // Generate smart planning recommendations
        const plan = generatePlanningRecommendations(data, units);
        setPlanningData(plan);
      } catch (err: unknown) {
        console.error('Failed to load weather:', err);
        const errMessage = err instanceof Error ? err.message : 'Unable to fetch weather forecast data.';
        setError(`Failed to retrieve weather for ${loc.name}. ${errMessage}`);
      } finally {
        setIsLoading(false);
      }
    },
    [unitSystem]
  );

  // On mount or when location/unit system changes
  useEffect(() => {
    loadWeatherData(currentLocation, unitSystem);
  }, [currentLocation, unitSystem, loadWeatherData]);

  // Handle location selection
  const handleSelectLocation = (loc: LocationData) => {
    setCurrentLocation(loc);
  };

  // Handle Geolocation
  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoadingLocation(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const loc = await reverseGeocode(lat, lon);
          setCurrentLocation(loc);
        } catch (err) {
          console.error('Geolocation reverse lookup error:', err);
          setError('Could not determine city name from your GPS position.');
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (err) => {
        console.warn('Geolocation permission denied or failed:', err);
        setError('Location permission was denied or unavailable. Please search for a city manually.');
        setIsLoadingLocation(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#e0e0e0] font-sans selection:bg-[#c5a47e] selection:text-[#0a0a0c]">
      
      {/* App Navigation Header */}
      <Header
        currentLocation={currentLocation}
        onSelectLocation={handleSelectLocation}
        onUseGeolocation={handleUseGeolocation}
        isLoadingLocation={isLoadingLocation}
        unitSystem={unitSystem}
        onToggleUnitSystem={handleToggleUnitSystem}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Saved Favorites Quick Bar */}
        <FavoritesBar
          favorites={favorites}
          onSelectFavorite={handleSelectLocation}
          onRemoveFavorite={handleToggleFavorite}
          currentLocation={currentLocation}
        />

        {/* Loading State */}
        {isLoading && !weatherData && (
          <div className="min-h-[500px] flex flex-col items-center justify-center space-y-4">
            <div className="p-4 rounded-sm bg-[#141417] border border-[#2a2a2d] shadow-2xl animate-bounce">
              <Loader2 className="w-10 h-10 text-[#c5a47e] animate-spin" />
            </div>
            <div className="text-[#e0e0e0] text-lg font-serif italic tracking-wide">Fetching Open-Meteo Weather Data...</div>
            <p className="text-[#8a8a8d] text-sm">Gathering atmospheric readings for {currentLocation.name}</p>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <ErrorMessage
            message={error}
            onRetry={() => loadWeatherData(currentLocation)}
            onSelectPopularCity={handleSelectLocation}
          />
        )}

        {/* Dashboard Content */}
        {weatherData && planningData && !error && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Weather Hero Card */}
            <WeatherHero
              weather={weatherData}
              location={currentLocation}
              unitSystem={unitSystem}
            />

            {/* Smart Planning Recommendations */}
            <PlanningRecommendations planning={planningData} />

            {/* Hourly Trend Chart */}
            <HourlyForecastChart
              hourly={weatherData.hourly}
              unitSystem={unitSystem}
              timezone={weatherData.timezone}
            />

            {/* 7-Day Daily Forecast */}
            <DailyForecast
              daily={weatherData.daily}
              unitSystem={unitSystem}
              timezone={weatherData.timezone}
            />

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#2a2a2d] bg-[#0a0a0c] py-8 text-center text-xs text-[#8a8a8d]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#c5a47e]" />
            <span className="font-semibold text-[#e0e0e0]">Weather Intelligence</span>
            <span>• Powered by Open-Meteo Public API</span>
          </div>
          <div className="text-[#8a8a8d]">
            No API keys required • Non-commercial open meteorological data
          </div>
        </div>
      </footer>

    </div>
  );
}
