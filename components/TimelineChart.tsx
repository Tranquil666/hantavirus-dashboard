'use client';

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import { TimelineEntry } from '@/types/hantavirus';

interface TimelineChartProps {
  data: TimelineEntry[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  return (
    <div className="card">
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>Outbreak Timeline</div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Cases and deaths over time</div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="gradCases" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradDeaths" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(42, 46, 69, 0.8)" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#5a6380', fontSize: 11, fontFamily: 'Inter' }}
            interval={Math.max(0, Math.floor(data.length / 7))}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5a6380', fontSize: 11, fontFamily: 'Inter' }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: '12px',
              color: 'var(--text-primary)',
            }}
            labelStyle={{ color: 'var(--text-secondary)', fontWeight: 600 }}
            formatter={(value) => (typeof value === 'number' ? value.toLocaleString() : value)}
          />
          <Legend
            wrapperStyle={{ paddingTop: '16px', fontSize: '12px', fontFamily: 'Inter' }}
          />
          <Area type="monotone" dataKey="cases" stroke="#ef4444" fill="url(#gradCases)" strokeWidth={2} name="Cases" dot={{ r: 3, fill: '#ef4444' }} />
          <Area type="monotone" dataKey="deaths" stroke="#f59e0b" fill="url(#gradDeaths)" strokeWidth={2} name="Deaths" dot={{ r: 3, fill: '#f59e0b' }} />
        </AreaChart>
      </ResponsiveContainer>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)', fontSize: '12px', color: 'var(--text-muted)' }}>
        {data.length} data points from HantaCount API
      </div>
    </div>
  );
}
