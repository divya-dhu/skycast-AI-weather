
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface WeatherChartProps {
  data: Array<{
    date: string;
    avgTemp: number;
    maxTemp: number;
    minTemp: number;
  }>;
}

const WeatherChart: React.FC<WeatherChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-[300px] w-full flex items-center justify-center text-white/20 border border-white/5 rounded-2xl bg-white/5 italic">
        Historical trend data unavailable for this location.
      </div>
    );
  }

  return (
    <div className="w-full relative" style={{ height: '300px', minHeight: '300px' }}>
      {/* 
        Using a key on ResponsiveContainer can force a re-render when data changes, 
        often helping Recharts recalculate dimensions correctly. 
      */}
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={300} key={data.length}>
        <AreaChart 
          data={data} 
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="rgba(255,255,255,0.3)" 
            tick={{fontSize: 10}}
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis 
            stroke="rgba(255,255,255,0.3)" 
            tick={{fontSize: 10}}
            tickLine={false}
            axisLine={false}
            unit="°"
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              border: '1px solid rgba(255,255,255,0.1)', 
              borderRadius: '12px', 
              color: '#fff',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
            }}
            itemStyle={{ color: '#fff', fontSize: '12px' }}
            cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
          />
          <Legend 
            verticalAlign="top" 
            align="right" 
            iconType="circle"
            wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }}
          />
          <Area 
            name="Average"
            type="monotone" 
            dataKey="avgTemp" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorAvg)" 
            isAnimationActive={true}
            animationDuration={1500}
          />
          <Area 
            name="Max"
            type="monotone" 
            dataKey="maxTemp" 
            stroke="#ef4444" 
            strokeWidth={1}
            strokeDasharray="5 5"
            fill="url(#colorMax)" 
            isAnimationActive={true}
            animationDuration={1500}
          />
          <Area 
            name="Min"
            type="monotone" 
            dataKey="minTemp" 
            stroke="#10b981" 
            strokeWidth={1}
            fill="transparent" 
            isAnimationActive={true}
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;
