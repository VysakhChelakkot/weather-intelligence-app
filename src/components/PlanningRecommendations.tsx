import React, { useState } from 'react';
import {
  Umbrella,
  Shirt,
  Car,
  Sun,
  Activity,
  Footprints,
  Bike,
  Mountain,
  Utensils,
  Camera,
  Sparkles,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { PlanningRecommendations as PlanningData, ActivityRating } from '../types/weather';

interface PlanningRecommendationsProps {
  planning: PlanningData;
}

export const PlanningRecommendations: React.FC<PlanningRecommendationsProps> = ({ planning }) => {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  const getActivityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return <Footprints className="w-5 h-5" />;
      case 'Bike':
        return <Bike className="w-5 h-5" />;
      case 'Mountain':
        return <Mountain className="w-5 h-5" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Camera':
        return <Camera className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-sky-400 bg-sky-500/10 border-sky-500/30';
    if (score >= 40) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  const getScoreProgressColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-sky-500';
    if (score >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="space-y-6">
      
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-sm bg-[#141417] text-[#c5a47e] border border-[#c5a47e]/40">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-serif italic font-normal text-[#e0e0e0]">Smart Planning Intelligence</h3>
            <p className="text-xs text-[#8a8a8d]">Hyper-local recommendations tailored to current conditions</p>
          </div>
        </div>
      </div>

      {/* 4 Core Planning Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. UMBRELLA ADVICE */}
        <div className={`p-5 rounded-sm border transition-all duration-200 flex flex-col justify-between ${
          planning.umbrella.needed
            ? 'bg-[#141417] border-[#c5a47e]/60 shadow-lg'
            : 'bg-[#141417] border-[#2a2a2d]'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a47e] flex items-center gap-1.5">
                <Umbrella className="w-4 h-4" /> Umbrella Check
              </span>
              <span className={`px-2.5 py-0.5 rounded-xs text-[10px] font-bold ${
                planning.umbrella.needed ? 'bg-[#c5a47e]/20 text-[#c5a47e] border border-[#c5a47e]/40' : 'bg-[#0a0a0c] text-[#8a8a8d] border border-[#2a2a2d]'
              }`}>
                {planning.umbrella.rainProbMax}% Rain Risk
              </span>
            </div>

            <h4 className="text-base font-bold text-[#e0e0e0] mb-2">{planning.umbrella.title}</h4>
            <p className="text-xs text-[#8a8a8d] leading-relaxed mb-4">{planning.umbrella.description}</p>
          </div>

          <div className="pt-3 border-t border-[#2a2a2d] flex items-center justify-between text-xs text-[#8a8a8d]">
            <span>Daily Precip:</span>
            <span className="font-semibold text-[#e0e0e0]">{planning.umbrella.precipSum.toFixed(1)} mm</span>
          </div>
        </div>

        {/* 2. OUTFIT GUIDE */}
        <div className="p-5 rounded-sm bg-[#141417] border border-[#2a2a2d] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a47e] flex items-center gap-1.5">
                <Shirt className="w-4 h-4" /> Outfit & Layers
              </span>
              <span className="px-2.5 py-0.5 rounded-xs text-[10px] font-bold bg-[#0a0a0c] text-[#c5a47e] border border-[#2a2a2d]">
                {planning.outfit.thermalRating}
              </span>
            </div>

            <h4 className="text-base font-bold text-[#e0e0e0] mb-1">{planning.outfit.title}</h4>
            <p className="text-xs text-[#8a8a8d] mb-3">{planning.outfit.summary}</p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {planning.outfit.items.map((item) => (
                <span
                  key={item}
                  className="px-2 py-1 rounded-xs text-[11px] font-medium bg-[#0a0a0c] text-[#e0e0e0] border border-[#2a2a2d]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#2a2a2d] flex items-center gap-1 text-xs text-[#8a8a8d]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a47e] shrink-0" />
            <span>Comfortable thermal balance</span>
          </div>
        </div>

        {/* 3. TRAVEL & COMMUTE SAFETY */}
        <div className="p-5 rounded-sm bg-[#141417] border border-[#2a2a2d] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a47e] flex items-center gap-1.5">
                <Car className="w-4 h-4" /> Travel Safety
              </span>
              <span className={`px-2.5 py-0.5 rounded-xs text-[10px] font-bold bg-[#0a0a0c] border border-[#2a2a2d] ${
                planning.travel.status === 'Safe'
                  ? 'text-[#c5a47e]'
                  : planning.travel.status === 'Caution'
                  ? 'text-amber-400'
                  : 'text-rose-400'
              }`}>
                {planning.travel.status}
              </span>
            </div>

            <h4 className="text-base font-bold text-[#e0e0e0] mb-2">{planning.travel.title}</h4>
            <p className="text-xs text-[#8a8a8d] leading-relaxed mb-4">{planning.travel.description}</p>
          </div>

          <div className="pt-3 border-t border-[#2a2a2d] flex items-center justify-between text-xs text-[#8a8a8d]">
            <span>Road Condition:</span>
            <span className="font-semibold text-[#e0e0e0]">{planning.travel.roadCondition}</span>
          </div>
        </div>

        {/* 4. UV INDEX & SUN ADVICE */}
        <div className="p-5 rounded-sm bg-[#141417] border border-[#2a2a2d] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#c5a47e] flex items-center gap-1.5">
                <Sun className="w-4 h-4" /> UV & Sun Protection
              </span>
              <span className="px-2.5 py-0.5 rounded-xs text-[10px] font-bold bg-[#0a0a0c] text-[#c5a47e] border border-[#2a2a2d]">
                Index: {planning.uv.index}
              </span>
            </div>

            <h4 className="text-base font-bold text-[#e0e0e0] mb-2">{planning.uv.level}</h4>
            <p className="text-xs text-[#8a8a8d] leading-relaxed mb-4">{planning.uv.advice}</p>
          </div>

          <div className="pt-3 border-t border-[#2a2a2d] flex items-center justify-between text-xs text-[#8a8a8d]">
            <span>Exposure Window:</span>
            <span className="font-semibold text-[#e0e0e0]">Peak 11 AM - 3 PM</span>
          </div>
        </div>

      </div>

      {/* OUTDOOR ACTIVITY RADAR */}
      <div className="bg-[#141417] border border-[#2a2a2d] rounded-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#c5a47e]" />
            <h4 className="text-lg font-serif italic font-normal text-[#e0e0e0]">Outdoor Activity Forecast</h4>
          </div>
          <span className="text-xs text-[#8a8a8d]">Scores computed from wind, rain & temp</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {planning.activities.map((act) => {
            const isExpanded = selectedActivity === act.id;
            return (
              <div
                key={act.id}
                className={`p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  isExpanded
                    ? 'bg-[#1e1e21] border-[#c5a47e]/50 shadow-md'
                    : 'bg-[#0a0a0c] border-[#2a2a2d] hover:border-[#c5a47e]/40'
                }`}
                onClick={() => setSelectedActivity(isExpanded ? null : act.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xs bg-[#141417] text-[#c5a47e] border border-[#2a2a2d]">
                      {getActivityIcon(act.icon)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#e0e0e0]">{act.title}</div>
                      <div className="text-xs text-[#8a8a8d]">{act.category}</div>
                    </div>
                  </div>

                  <div className="px-2.5 py-1 rounded-xs text-xs font-mono font-bold bg-[#141417] text-[#c5a47e] border border-[#c5a47e]/30">
                    {act.score}/100
                  </div>
                </div>

                {/* Score Progress Bar */}
                <div className="w-full bg-[#141417] h-1.5 rounded-xs overflow-hidden my-3 border border-[#2a2a2d]">
                  <div
                    className="h-full rounded-xs bg-[#c5a47e] transition-all duration-500"
                    style={{ width: `${act.score}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#8a8a8d] font-medium truncate pr-2">{act.tip}</span>
                  <button type="button" className="text-[#8a8a8d] hover:text-white shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-[#2a2a2d] text-xs text-[#8a8a8d] space-y-1.5">
                    <div className="font-semibold text-[#c5a47e]">Environmental Parameters:</div>
                    <p className="text-[#8a8a8d] bg-[#0a0a0c] p-2 rounded-xs border border-[#2a2a2d] font-mono">
                      {act.details}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
