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
import { TimelineEntry } from '@/types/hantavirus';

interface TimelineChartProps {
  data: TimelineEntry[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Outbreak Timeline</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            interval={Math.floor(data.length / 7)}
          />
          <YAxis label={{ value: 'Cases', angle: -90, position: 'insideLeft' }} />
          <Tooltip
            formatter={(value) => (typeof value === 'number' ? value.toLocaleString() : value)}
            labelFormatter={(label) => `Date: ${label}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="cases"
            stroke="#dc2626"
            dot={false}
            name="Cases"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="deaths"
            stroke="#ea580c"
            dot={false}
            name="Deaths"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
