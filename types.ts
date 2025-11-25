export interface ChartDataPoint {
  day: string;
  date: string; // e.g., "11/25"
  temp_high: number;
  temp_low: number;
  condition: string; // for icon
  condition_text: string; // e.g., "Sunny"
  wind_text?: string;
}

export interface AqiData {
  value: number;
  level: string;
  pollutant?: string;
}

export interface CurrentWeather {
  temp: number;
  condition_text: string;
  condition_code: string;
  temp_high: number;
  temp_low: number;
  feels_like: number;
  wind_text: string;
  humidity: string;
  uv_index: string;
  precipitation: string; // Chance or amount
  aqi?: AqiData;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface WeatherResponse {
  rawText: string;
  current: CurrentWeather;
  forecast: ChartDataPoint[];
  groundingChunks: GroundingChunk[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}