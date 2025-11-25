import { GoogleGenAI } from "@google/genai";
import { WeatherResponse, ChartDataPoint, CurrentWeather } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchWeatherData = async (location: string): Promise<WeatherResponse> => {
  try {
    const prompt = `
      请查询 "${location}" 的实时天气详细数据和未来7天预报。
      
      请以友好的天气预报员口吻，用中文回答当前概况。

      IMPORTANT: At the VERY END of your response, strictly create a JSON code block wrapped in \`\`\`json containing structured data.
      The JSON structure must be EXACTLY like this object:
      {
        "current": {
          "temp": 10, // number
          "condition_text": "晴", // string
          "condition_code": "sunny", // one of: "sunny", "cloudy", "partly_cloudy", "rain", "snow", "thunderstorm", "fog", "windy", "clear"
          "temp_high": 15, // number
          "temp_low": 2, // number
          "feels_like": 8, // number
          "wind_text": "西南风 4级", // string
          "humidity": "45%", // string
          "uv_index": "中等", // string
          "precipitation": "0mm", // string (rainfall amount or chance)
          "aqi": {
            "value": 56,
            "level": "良",
            "pollutant": "PM2.5"
          }
        },
        "forecast": [
          {
            "day": "今天", 
            "date": "11/24", 
            "temp_high": 15, 
            "temp_low": 2, 
            "condition": "sunny", 
            "condition_text": "晴",
            "wind_text": "北风3级"
          },
          ... (total 7 days)
        ]
      }
      \`\`\`
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const fullText = response.text || "无法获取天气信息。";
    const groundingChunks = (response.candidates?.[0]?.groundingMetadata?.groundingChunks || []) as any;

    let parsedData: any = {};
    let displayPropertiesText = fullText;

    const jsonMatch = fullText.match(/```json\n([\s\S]*?)\n```/);
    
    if (jsonMatch && jsonMatch[1]) {
      try {
        parsedData = JSON.parse(jsonMatch[1]);
        displayPropertiesText = fullText.replace(jsonMatch[0], '').trim();
      } catch (e) {
        console.error("Failed to parse embedded JSON data", e);
      }
    }

    // Default fallbacks if parsing fails partially
    const current: CurrentWeather = parsedData.current || {
      temp: 0,
      condition_text: "未知",
      condition_code: "cloudy",
      temp_high: 0,
      temp_low: 0,
      feels_like: 0,
      wind_text: "未知",
      humidity: "-",
      uv_index: "-",
      precipitation: "-"
    };

    const forecast: ChartDataPoint[] = Array.isArray(parsedData.forecast) ? parsedData.forecast : [];

    return {
      rawText: displayPropertiesText,
      current,
      forecast,
      groundingChunks
    };

  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};