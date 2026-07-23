import React from 'react';
import { AlertCircle, RefreshCw, Search, MapPin } from 'lucide-react';
import { LocationData } from '../types/weather';
import { POPULAR_CITIES } from '../services/weatherService';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onSelectPopularCity?: (city: LocationData) => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  onSelectPopularCity,
}) => {
  return (
    <div className="bg-[#141417] border border-[#2a2a2d] rounded-sm p-8 max-w-2xl mx-auto shadow-2xl text-center space-y-6">
      <div className="w-14 h-14 rounded-sm bg-[#0a0a0c] border border-rose-500/40 text-rose-400 mx-auto flex items-center justify-center">
        <AlertCircle className="w-7 h-7" />
      </div>

      <div>
        <h3 className="text-xl font-serif italic font-normal text-[#e0e0e0] mb-2">Location Not Found or Network Error</h3>
        <p className="text-sm text-[#8a8a8d] max-w-md mx-auto leading-relaxed">{message}</p>
      </div>

      <div className="bg-[#0a0a0c] p-4 rounded-sm border border-[#2a2a2d] text-left text-xs text-[#8a8a8d] space-y-2 max-w-md mx-auto">
        <div className="font-semibold text-[#e0e0e0] flex items-center gap-1.5 mb-1">
          <Search className="w-3.5 h-3.5 text-[#c5a47e]" /> Search Tips & Guidance:
        </div>
        <ul className="list-disc list-inside space-y-1 text-[#8a8a8d]">
          <li>Check for typos or misspellings in the city name.</li>
          <li>Try searching with country or state appended (e.g. &quot;Paris, France&quot; or &quot;Austin, Texas&quot;).</li>
          <li>Use the &quot;My Location&quot; button to view local forecast via GPS.</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {onRetry && (
          <button
            type="button"
            id="error-retry-btn"
            onClick={onRetry}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xs bg-[#c5a47e] hover:bg-[#b5946e] text-[#0a0a0c] font-semibold text-sm transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        )}
      </div>

      {/* Popular Cities Fallback */}
      {onSelectPopularCity && (
        <div className="pt-4 border-t border-[#2a2a2d]">
          <div className="text-xs text-[#8a8a8d] font-semibold mb-3">Or choose a major global city:</div>
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_CITIES.slice(0, 5).map((city) => (
              <button
                key={city.id}
                type="button"
                id={`error-popular-${city.id}`}
                onClick={() => onSelectPopularCity(city)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#0a0a0c] hover:bg-[#1e1e21] text-xs font-medium text-[#e0e0e0] hover:text-[#c5a47e] border border-[#2a2a2d] transition-colors"
              >
                <MapPin className="w-3 h-3 text-[#c5a47e]" />
                <span>{city.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
