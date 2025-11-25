import React from 'react';
import { AqiData } from '../types';

interface AqiCardProps {
  data: AqiData;
}

const AqiCard: React.FC<AqiCardProps> = ({ data }) => {
  if (!data) return null;

  const getAqiColor = (value: number) => {
    if (value <= 50) return 'bg-emerald-500 shadow-emerald-500/50';
    if (value <= 100) return 'bg-yellow-500 shadow-yellow-500/50';
    if (value <= 150) return 'bg-orange-500 shadow-orange-500/50';
    if (value <= 200) return 'bg-red-500 shadow-red-500/50';
    if (value <= 300) return 'bg-purple-500 shadow-purple-500/50';
    return 'bg-red-900 shadow-red-900/50';
  };

  const bgClass = getAqiColor(data.value);

  return (
    <div className="w-full glass-panel rounded-xl p-4 mt-4 animate-fade-in flex items-center justify-between relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
      
      <div className="flex items-center gap-4 z-10">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg transition-colors duration-500 ${bgClass}`}>
          {data.value}
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-white/60 font-semibold tracking-wider uppercase">空气质量指数 (AQI)</span>
          <span className="text-xl font-bold text-white flex items-center gap-2">
            {data.level}
            <span className={`inline-block w-2 h-2 rounded-full ${bgClass.split(' ')[0]}`}></span>
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end z-10">
        <span className="text-xs text-white/60 font-semibold tracking-wider uppercase mb-1">主要污染物</span>
        <span className="text-lg font-mono text-white/90 bg-white/10 px-2 py-0.5 rounded border border-white/10">
          {data.pollutant || 'N/A'}
        </span>
      </div>
    </div>
  );
};

export default AqiCard;