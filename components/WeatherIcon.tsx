import React from 'react';

interface WeatherIconProps {
  condition?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ condition }) => {
  if (!condition) return null;

  // Normalize input
  const normalizedCondition = condition.toLowerCase().trim();

  let iconClass = 'fas fa-cloud'; // Default
  let colorClass = 'text-gray-200';
  let animationClass = '';

  switch (normalizedCondition) {
    case 'sunny':
    case 'clear':
      iconClass = 'fas fa-sun';
      colorClass = 'text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]';
      animationClass = 'animate-spin-slow'; // Custom spin or just static
      break;
    case 'partly_cloudy':
      iconClass = 'fas fa-cloud-sun';
      colorClass = 'text-yellow-200';
      break;
    case 'cloudy':
    case 'overcast':
      iconClass = 'fas fa-cloud';
      colorClass = 'text-gray-300 drop-shadow-lg';
      break;
    case 'rain':
    case 'showers':
    case 'drizzle':
      iconClass = 'fas fa-cloud-rain';
      colorClass = 'text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]';
      animationClass = 'animate-bounce-slight';
      break;
    case 'thunderstorm':
    case 'storm':
      iconClass = 'fas fa-bolt';
      colorClass = 'text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.8)]';
      animationClass = 'animate-pulse';
      break;
    case 'snow':
      iconClass = 'fas fa-snowflake';
      colorClass = 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]';
      animationClass = 'animate-spin-slow';
      break;
    case 'fog':
    case 'mist':
    case 'haze':
      iconClass = 'fas fa-smog';
      colorClass = 'text-gray-400';
      break;
    case 'windy':
      iconClass = 'fas fa-wind';
      colorClass = 'text-blue-200';
      break;
    default:
      iconClass = 'fas fa-cloud-sun'; // Fallback
      colorClass = 'text-white/80';
  }

  return (
    <div className={`text-6xl md:text-8xl mb-4 ${colorClass} ${animationClass} transition-all duration-1000 transform hover:scale-110`}>
      <i className={iconClass}></i>
      <style>{`
        .animate-spin-slow {
          animation: spin 12s linear infinite;
        }
        @keyframes bounce-slight {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slight {
          animation: bounce-slight 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default WeatherIcon;