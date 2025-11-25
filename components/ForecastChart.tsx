import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { ChartDataPoint } from '../types';

interface ForecastChartProps {
  data: ChartDataPoint[];
}

const ForecastChart: React.FC<ForecastChartProps> = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-64 mt-6 glass-panel rounded-xl p-4 animate-fade-in">
      <h3 className="text-white/90 text-sm font-semibold mb-4 ml-2">🌡️ 温度趋势 (5天)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis 
            dataKey="day" 
            stroke="rgba(255,255,255,0.6)" 
            tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.6)" 
            tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
            unit="°"
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(30, 58, 138, 0.8)', 
              borderRadius: '8px', 
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff' 
            }}
            itemStyle={{ color: '#fff' }}
          />
          <Legend wrapperStyle={{ paddingTop: '10px' }} />
          <Line 
            type="monotone" 
            dataKey="temp_high" 
            name="最高温" 
            stroke="#fca5a5" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#fca5a5', strokeWidth: 2, stroke: '#fff' }} 
            activeDot={{ r: 6 }} 
          />
          <Line 
            type="monotone" 
            dataKey="temp_low" 
            name="最低温" 
            stroke="#93c5fd" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#93c5fd', strokeWidth: 2, stroke: '#fff' }} 
            activeDot={{ r: 6 }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ForecastChart;