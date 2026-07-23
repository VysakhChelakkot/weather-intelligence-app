import React from 'react';
import { Star, MapPin, X, ChevronRight } from 'lucide-react';
import { LocationData } from '../types/weather';

interface FavoritesBarProps {
  favorites: LocationData[];
  onSelectFavorite: (loc: LocationData) => void;
  onRemoveFavorite: (loc: LocationData) => void;
  currentLocation: LocationData | null;
}

export const FavoritesBar: React.FC<FavoritesBarProps> = ({
  favorites,
  onSelectFavorite,
  onRemoveFavorite,
  currentLocation,
}) => {
  if (favorites.length === 0) return null;

  return (
    <div className="bg-[#141417] border border-[#2a2a2d] rounded-sm p-4 backdrop-blur-md">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-[10px] font-bold text-[#8a8a8d] uppercase tracking-widest">
          <Star className="w-3.5 h-3.5 text-[#c5a47e] fill-[#c5a47e]" />
          <span>Saved Favorite Cities ({favorites.length})</span>
        </div>
        <span className="text-[10px] text-[#8a8a8d] uppercase tracking-wider">Quick launch</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {favorites.map((city) => {
          const isActive = currentLocation
            ? currentLocation.latitude === city.latitude && currentLocation.longitude === city.longitude
            : false;

          return (
            <div
              key={`${city.id}-${city.latitude}-${city.longitude}`}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-xs text-xs font-medium border transition-all ${
                isActive
                  ? 'bg-[#c5a47e]/20 text-[#c5a47e] border-[#c5a47e]/50 shadow-sm'
                  : 'bg-[#0a0a0c] text-[#8a8a8d] border-[#2a2a2d] hover:bg-[#1e1e21] hover:text-[#e0e0e0]'
              }`}
            >
              <button
                type="button"
                id={`fav-city-${city.id}`}
                onClick={() => onSelectFavorite(city)}
                className="flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#c5a47e]" />
                <span className="font-semibold">{city.name}</span>
                {city.country && <span className="text-[10px] text-[#8a8a8d] font-normal">({city.country})</span>}
              </button>

              <button
                type="button"
                id={`remove-fav-${city.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(city);
                }}
                className="p-0.5 rounded-xs hover:bg-[#2a2a2d] text-[#8a8a8d] hover:text-rose-400 transition-colors"
                title="Remove favorite"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
