import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Star,
  X,
  Compass,
  Loader2,
  Sparkles,
  Check
} from 'lucide-react';
import { LocationData, UnitSystem } from '../types/weather';
import { searchCities, POPULAR_CITIES } from '../services/weatherService';

interface HeaderProps {
  currentLocation: LocationData | null;
  onSelectLocation: (loc: LocationData) => void;
  onUseGeolocation: () => void;
  isLoadingLocation: boolean;
  unitSystem: UnitSystem;
  onToggleUnitSystem: (unit: UnitSystem) => void;
  favorites: LocationData[];
  onToggleFavorite: (loc: LocationData) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLocation,
  onSelectLocation,
  onUseGeolocation,
  isLoadingLocation,
  unitSystem,
  onToggleUnitSystem,
  favorites,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounced search
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const results = await searchCities(query);
        setSearchResults(results);
        setIsOpenDropdown(true);
      } catch (err) {
        console.error('Failed to search cities:', err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpenDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (loc: LocationData) => {
    onSelectLocation(loc);
    setQuery('');
    setIsOpenDropdown(false);
  };

  const isCurrentFavorite = currentLocation
    ? favorites.some((f) => f.latitude === currentLocation.latitude && f.longitude === currentLocation.longitude)
    : false;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0a0a0c]/90 border-b border-[#2a2a2d] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#141417] border border-[#c5a47e]/40 flex items-center justify-center shadow-md">
                <Sparkles className="w-4 h-4 text-[#c5a47e]" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-[#c5a47e] font-semibold">
                  Meteorological Intelligence
                </span>
                <h1 className="text-2xl font-serif italic font-light text-[#e0e0e0] leading-none">
                  Aura.
                </h1>
              </div>
            </div>

            {/* Mobile Unit Switcher & Favorite Star */}
            <div className="flex items-center gap-2 md:hidden">
              {currentLocation && (
                <button
                  type="button"
                  id="mobile-fav-toggle"
                  onClick={() => onToggleFavorite(currentLocation)}
                  className={`p-2 rounded-sm transition-colors border ${
                    isCurrentFavorite
                      ? 'bg-[#c5a47e]/20 text-[#c5a47e] border-[#c5a47e]/50'
                      : 'bg-[#141417] text-[#8a8a8d] border-[#2a2a2d] hover:text-[#c5a47e]'
                  }`}
                  title={isCurrentFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Star className={`w-4 h-4 ${isCurrentFavorite ? 'fill-[#c5a47e]' : ''}`} />
                </button>
              )}
              <div className="flex bg-[#141417] rounded-sm p-1 border border-[#2a2a2d]">
                <button
                  type="button"
                  id="mobile-unit-metric"
                  onClick={() => onToggleUnitSystem('metric')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-xs transition-all ${
                    unitSystem === 'metric'
                      ? 'bg-[#c5a47e] text-[#0a0a0c] shadow-sm font-bold'
                      : 'text-[#8a8a8d] hover:text-white'
                  }`}
                >
                  °C
                </button>
                <button
                  type="button"
                  id="mobile-unit-imperial"
                  onClick={() => onToggleUnitSystem('imperial')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-xs transition-all ${
                    unitSystem === 'imperial'
                      ? 'bg-[#c5a47e] text-[#0a0a0c] shadow-sm font-bold'
                      : 'text-[#8a8a8d] hover:text-white'
                  }`}
                >
                  °F
                </button>
              </div>
            </div>
          </div>

          {/* Search Box & Geolocation Button */}
          <div className="relative w-full md:max-w-md" ref={dropdownRef}>
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-[#8a8a8d] pointer-events-none" />
              <input
                id="city-search-input"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpenDropdown(true);
                }}
                onFocus={() => setIsOpenDropdown(true)}
                placeholder="Search city, district, or region..."
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-[#141417] border-b border-[#2a2a2d] focus:border-[#c5a47e] text-[#e0e0e0] placeholder-[#4a4a4d] outline-none transition-colors"
              />

              {query && (
                <button
                  type="button"
                  id="clear-search-btn"
                  onClick={() => setQuery('')}
                  className="absolute right-12 p-1 text-[#8a8a8d] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Geolocation Button */}
              <button
                type="button"
                id="use-geolocation-btn"
                onClick={onUseGeolocation}
                disabled={isLoadingLocation}
                title="Use current location"
                className="absolute right-2 p-1.5 rounded-sm bg-[#1e1e21] hover:bg-[#c5a47e]/20 hover:text-[#c5a47e] text-[#8a8a8d] transition-colors border border-[#2a2a2d]"
              >
                {isLoadingLocation ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#c5a47e]" />
                ) : (
                  <MapPin className="w-4 h-4 text-[#c5a47e]" />
                )}
              </button>
            </div>

            {/* Dropdown Results */}
            {isOpenDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#141417] border border-[#2a2a2d] rounded-sm shadow-2xl overflow-hidden z-50 max-h-80 overflow-y-auto divide-y divide-[#1e1e21]">
                {isSearching ? (
                  <div className="p-4 text-center text-[#8a8a8d] text-sm flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-[#c5a47e]" />
                    Searching cities...
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((loc) => (
                    <button
                      key={`${loc.id}-${loc.latitude}-${loc.longitude}`}
                      type="button"
                      id={`city-result-${loc.id}`}
                      onClick={() => handleSelect(loc)}
                      className="w-full px-4 py-3 text-left hover:bg-[#1e1e21] flex items-center justify-between group transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#c5a47e] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-sm font-semibold text-[#e0e0e0] group-hover:text-[#c5a47e]">
                            {loc.name}
                          </div>
                          <div className="text-xs text-[#8a8a8d]">
                            {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-xs bg-[#0a0a0c] text-[#8a8a8d] border border-[#2a2a2d]">
                        {loc.country_code || 'GEO'}
                      </span>
                    </button>
                  ))
                ) : query.trim().length >= 2 ? (
                  <div className="p-4 text-center text-[#8a8a8d] text-sm">
                    No matching cities found for &quot;{query}&quot;. Try checking the spelling.
                  </div>
                ) : (
                  /* Popular Cities Quick Picks */
                  <div className="p-3">
                    <div className="text-[10px] font-semibold text-[#8a8a8d] uppercase tracking-widest mb-2 px-2 flex items-center justify-between">
                      <span>Popular Destinations</span>
                      <Compass className="w-3.5 h-3.5 text-[#8a8a8d]" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {POPULAR_CITIES.map((city) => (
                        <button
                          key={city.id}
                          type="button"
                          id={`popular-city-${city.id}`}
                          onClick={() => handleSelect(city)}
                          className="px-3 py-2 text-left rounded-sm hover:bg-[#1e1e21] text-sm text-[#e0e0e0] hover:text-[#c5a47e] flex items-center justify-between transition-colors"
                        >
                          <span className="font-medium">{city.name}</span>
                          <span className="text-xs text-[#8a8a8d]">{city.country}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Controls (Favorite + Unit Toggle) */}
          <div className="hidden md:flex items-center gap-3">
            {currentLocation && (
              <button
                type="button"
                id="desktop-fav-toggle"
                onClick={() => onToggleFavorite(currentLocation)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm border transition-all ${
                  isCurrentFavorite
                    ? 'bg-[#c5a47e]/20 text-[#c5a47e] border-[#c5a47e]/50 shadow-sm'
                    : 'bg-[#141417] text-[#8a8a8d] border-[#2a2a2d] hover:bg-[#1e1e21] hover:text-[#c5a47e]'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${isCurrentFavorite ? 'fill-[#c5a47e] text-[#c5a47e]' : ''}`} />
                {isCurrentFavorite ? 'Saved Favorite' : 'Save City'}
              </button>
            )}

            {/* Unit Switcher */}
            <div className="flex bg-[#141417] rounded-sm p-1 border border-[#2a2a2d]">
              <button
                type="button"
                id="unit-system-metric"
                onClick={() => onToggleUnitSystem('metric')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xs transition-all ${
                  unitSystem === 'metric'
                    ? 'bg-[#c5a47e] text-[#0a0a0c] font-bold shadow-sm'
                    : 'text-[#8a8a8d] hover:text-white'
                }`}
              >
                °C, km/h
              </button>
              <button
                type="button"
                id="unit-system-imperial"
                onClick={() => onToggleUnitSystem('imperial')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xs transition-all ${
                  unitSystem === 'imperial'
                    ? 'bg-[#c5a47e] text-[#0a0a0c] font-bold shadow-sm'
                    : 'text-[#8a8a8d] hover:text-white'
                }`}
              >
                °F, mph
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
