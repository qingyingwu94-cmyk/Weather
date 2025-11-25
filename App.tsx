import React, { useState, useMemo } from 'react';
import SearchBar from './components/SearchBar';
import WeatherHeader from './components/WeatherHeader';
import WeatherGrid from './components/WeatherGrid';
import ForecastList from './components/ForecastList';
import SourceList from './components/SourceList';
import { fetchWeatherData } from './services/geminiService';
import { WeatherResponse, LoadingState, CurrentWeather } from './types';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [currentLocation, setCurrentLocation] = useState<string>('');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const handleSearch = async (location: string) => {
    setLoadingState(LoadingState.LOADING);
    setErrorMsg('');
    setCurrentLocation(location);
    setData(null);
    setSelectedDayIndex(0); // Reset selection on new search

    try {
      const response = await fetchWeatherData(location);
      setData(response);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoadingState(LoadingState.ERROR);
      setErrorMsg("无法获取天气信息，请稍后重试或检查 API Key。");
    }
  };

  // Compute the data to display in the Header and Grid
  // If selectedDayIndex is 0, show the real current data.
  // If > 0, show data mapped from the forecast array.
  const displayData: CurrentWeather | null = useMemo(() => {
    if (!data) return null;
    
    if (selectedDayIndex === 0) {
      return data.current;
    }

    const forecastDay = data.forecast[selectedDayIndex];
    if (!forecastDay) return data.current;

    // Map forecast data to CurrentWeather format for display
    return {
      temp: forecastDay.temp_high, // Show high temp as the main number for future days
      condition_text: forecastDay.condition_text,
      condition_code: forecastDay.condition,
      temp_high: forecastDay.temp_high,
      temp_low: forecastDay.temp_low,
      feels_like: undefined as unknown as number, // Not available in simple forecast
      wind_text: forecastDay.wind_text || "未知",
      humidity: "-", // Not available
      uv_index: "-", // Not available
      precipitation: "-", // Not available
      aqi: undefined // Hide AQI for future
    };
  }, [data, selectedDayIndex]);

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-10 flex flex-col items-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-700 to-blue-400 font-sans">
       {/* Background Decor */}
       <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-sky-400/20 rounded-full blur-[120px] pointer-events-none" />
       <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <main className="w-full max-w-md md:max-w-2xl lg:max-w-3xl flex flex-col items-center gap-2 relative z-10">
        
        <SearchBar onSearch={handleSearch} isLoading={loadingState === LoadingState.LOADING} />

        {loadingState === LoadingState.IDLE && (
          <div className="flex flex-col items-center justify-center h-[50vh] text-white/50 text-center animate-pulse">
            <i className="fas fa-cloud-sun text-6xl mb-4 opacity-50"></i>
            <p className="text-lg">输入城市名称，开启智能天气之旅</p>
          </div>
        )}

        {loadingState === LoadingState.LOADING && (
          <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
            <p className="text-white/80 font-light animate-pulse">正在解析大气数据...</p>
          </div>
        )}

        {loadingState === LoadingState.ERROR && (
          <div className="w-full mt-10 glass-panel p-6 rounded-xl border-l-4 border-red-400 animate-shake">
            <h3 className="text-red-200 font-bold mb-1"><i className="fas fa-exclamation-circle mr-2"></i>获取失败</h3>
            <p className="text-white/80 text-sm">{errorMsg}</p>
          </div>
        )}

        {loadingState === LoadingState.SUCCESS && data && displayData && (
          <div className="w-full flex flex-col gap-4 animate-fade-in-up pb-10">
            
            {/* Top Section: Header */}
            <WeatherHeader 
              location={currentLocation} 
              data={displayData} 
              onCitySelect={handleSearch}
              isForecastView={selectedDayIndex > 0}
            />

            {/* Middle Section: Grid Stats */}
            <WeatherGrid data={displayData} />

            {/* Bottom Section: 7-Day Forecast */}
            <ForecastList 
              forecast={data.forecast} 
              selectedIndex={selectedDayIndex}
              onDaySelect={setSelectedDayIndex}
            />

            {/* AI Summary Text - Only show when viewing today/current */}
            {selectedDayIndex === 0 && (
              <div className="glass-panel rounded-xl p-4 mt-2">
                  <div className="flex items-center gap-2 mb-2 text-white/60 text-xs uppercase tracking-widest">
                    <i className="fas fa-robot"></i> AI 分析简报
                  </div>
                  <div className="text-sm text-white/90 leading-relaxed opacity-90">
                    {data.rawText}
                  </div>
              </div>
            )}

            {/* Citations */}
            <SourceList chunks={data.groundingChunks} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-white/20 text-[10px] relative z-10">
        <p>Weather data generated by Gemini 2.5 Flash with Grounding</p>
      </footer>
      
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;