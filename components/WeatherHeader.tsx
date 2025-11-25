import React, { useState } from 'react';
import { CurrentWeather } from '../types';
import WeatherIcon from './WeatherIcon';

interface WeatherHeaderProps {
  location: string;
  data: CurrentWeather;
  onCitySelect: (city: string) => void;
  isForecastView?: boolean; // To indicate if we are showing forecast data (affects UI slightly)
}

const POPULAR_CITIES = [
  "北京", "上海", "广州", "深圳", "杭州", 
  "成都", "武汉", "西安", "南京", "重庆", 
  "天津", "苏州", "长沙", "郑州", "青岛"
];

const WeatherHeader: React.FC<WeatherHeaderProps> = ({ location, data, onCitySelect, isForecastView = false }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getAqiColor = (level?: string) => {
    if (!level) return 'bg-gray-500';
    if (level.includes('优')) return 'bg-emerald-500';
    if (level.includes('良')) return 'bg-yellow-500 text-yellow-900';
    if (level.includes('污')) return 'bg-orange-500';
    return 'bg-blue-500';
  };

  const handleCityClick = (city: string) => {
    onCitySelect(city);
    setIsDropdownOpen(false);
  };

  return (
    <div className="w-full text-white relative z-20 animate-fade-in-up">
      {/* Location Name & Dropdown */}
      <div className="relative inline-block">
        <div 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 mb-1 cursor-pointer hover:opacity-80 transition-opacity group"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-wider drop-shadow-md">
            {location}
          </h2>
          <i className={`fas fa-chevron-down text-sm opacity-70 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}></i>
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 mt-2 w-48 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden animate-fade-in z-50">
            <div className="max-h-64 overflow-y-auto custom-scrollbar p-1">
              {POPULAR_CITIES.map((city) => (
                <button
                  key={city}
                  onClick={() => handleCityClick(city)}
                  className="w-full text-left px-4 py-2 text-white/90 hover:bg-white/20 hover:text-white text-sm rounded-lg transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between mt-6">
        {/* Left Side: Big Temp & Stats */}
        <div>
          <div className="flex items-center">
            <span className="text-8xl md:text-9xl font-light tracking-tighter drop-shadow-lg">
              {data.temp}°
            </span>
          </div>
          
          <div className="flex items-center gap-3 mt-2 text-lg md:text-xl font-medium">
            <span>{data.temp_low}~{data.temp_high}°C</span>
            <span>{data.condition_text}</span>
            {/* Only show AQI if it exists and we are NOT in forecast view (unless forecast has AQI, which our simplified model doesn't) */}
            {data.aqi && !isForecastView && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold shadow-sm ${getAqiColor(data.aqi.level)} text-white`}>
                {data.aqi.value} {data.aqi.level}
              </span>
            )}
          </div>

          <div className="mt-2 text-white/70 text-sm flex gap-3">
            {data.feels_like !== undefined && (
              <span><i className="fas fa-temperature-half mr-1"></i>体感 {data.feels_like}°</span>
            )}
            {data.feels_like !== undefined && <span>|</span>}
            <span>{data.wind_text}</span>
          </div>
        </div>

        {/* Right Side: Big Dynamic Icon */}
        <div className="hidden md:block transform scale-150 origin-top-right mr-4 opacity-90">
           <WeatherIcon condition={data.condition_code} />
        </div>
        {/* Mobile Icon (smaller) */}
        <div className="md:hidden transform scale-100 origin-top-right opacity-90">
           <WeatherIcon condition={data.condition_code} />
        </div>
      </div>

      {/* Dropdown overlay to close when clicking outside */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsDropdownOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default WeatherHeader;