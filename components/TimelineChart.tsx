'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { TimelineEntry } from '@/types/hantavirus';

interface TimelineChartProps {
  data: TimelineEntry[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  return (
    <div className="animate-slide-in-up">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl blur-xl" />

      <div className="relative glassmorphism p-8 rounded-2xl border border-white/10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 opacity-20">
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Outbreak Timeline</h2>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorDeaths" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              interval={Math.floor(data.length / 7)}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              label={{ value: 'Cases', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#f1f5f9' }}
              formatter={(value) => (typeof value === 'number' ? value.toLocaleString() : value)}
              labelFormatter={(label) => `Date: ${label}`}
              cursor={{ stroke: 'rgba(255, 255, 255, 0.2)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px', color: '#cbd5e1' }} />
            <Line
              type="monotone"
              dataKey="cases"
              stroke="#ef4444"
              dot={false}
              name="Cases"
              strokeWidth={3}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="deaths"
              stroke="#f97316"
              dot={false}
              name="Deaths"
              strokeWidth={3}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Footer info */}
        <div className="mt-6 pt-6 border-t border-white/10 text-sm text-slate-400">
          <p>Last {data.length} days of outbreak data</p>
        </div>
      </div>
    </div>
  );
}
