import React from 'react';
import { CurrentWeather } from '../types';

interface WeatherGridProps {
  data: CurrentWeather;
}

const WeatherGrid: React.FC<WeatherGridProps> = ({ data }) => {
  const items = [
    { label: '风力', value: data.wind_text, icon: 'fa-wind', color: 'text-blue-200' },
    { label: '湿度', value: data.humidity, icon: 'fa-droplet', color: 'text-cyan-200' },
    { label: '紫外线', value: data.uv_index, icon: 'fa-sun', color: 'text-yellow-200' },
    { label: '降水', value: data.precipitation, icon: 'fa-umbrella', color: 'text-indigo-200' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full mt-6">
      {items.map((item, idx) => (
        <div key={idx} className="glass-panel p-3 rounded-xl flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors">
          <i className={`fas ${item.icon} ${item.color} text-xl mb-2 opacity-80`}></i>
          <span className="text-white/60 text-xs mb-1">{item.label}</span>
          <span className="text-white font-semibold text-sm">{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default WeatherGrid;