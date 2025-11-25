import React from 'react';
import { ChartDataPoint } from '../types';
import WeatherIcon from './WeatherIcon';

interface ForecastListProps {
  forecast: ChartDataPoint[];
  selectedIndex: number;
  onDaySelect: (index: number) => void;
}

const ForecastList: React.FC<ForecastListProps> = ({ forecast, selectedIndex, onDaySelect }) => {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="w-full mt-6 glass-panel rounded-2xl p-4 md:p-6 transition-all duration-300">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-white/90 font-semibold text-sm">7天预报</h3>
        {selectedIndex !== 0 && (
           <button 
             onClick={(e) => { e.stopPropagation(); onDaySelect(0); }}
             className="text-xs text-white/70 bg-white/10 px-2 py-1 rounded hover:bg-white/20 transition-colors"
           >
             返回今天
           </button>
        )}
        {selectedIndex === 0 && (
           <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">趋势</span>
        )}
      </div>
      
      {/* Scrollable Container */}
      <div className="overflow-x-auto pb-2 custom-scrollbar">
        <div className="flex space-x-2 md:space-x-4 min-w-max px-2">
          {forecast.map((day, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <div 
                key={idx} 
                onClick={() => onDaySelect(idx)}
                className={`flex flex-col items-center space-y-3 min-w-[70px] p-2 rounded-xl cursor-pointer transition-all duration-300 border border-transparent ${
                  isSelected 
                    ? 'bg-white/20 border-white/30 shadow-lg transform scale-105' 
                    : 'hover:bg-white/10'
                }`}
              >
                <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-white/70'}`}>
                  {day.day}
                </span>
                <span className="text-white/40 text-[10px]">{day.date}</span>
                
                <div className="text-2xl my-1 transform scale-75">
                   <WeatherIcon condition={day.condition} />
                </div>
                
                <div className="flex flex-col items-center gap-1">
                  <span className="text-white font-bold">{day.temp_high}°</span>
                  <div className={`h-10 w-1 rounded-full my-1 ${
                    isSelected ? 'bg-gradient-to-b from-yellow-200 to-blue-300' : 'bg-gradient-to-b from-yellow-200/50 to-blue-300/20'
                  }`}></div>
                  <span className="text-blue-200 font-bold">{day.temp_low}°</span>
                </div>
  
                <span className="text-[10px] text-white/50 text-center whitespace-nowrap overflow-hidden text-ellipsis w-full">
                  {day.condition_text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
       <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};

export default ForecastList;