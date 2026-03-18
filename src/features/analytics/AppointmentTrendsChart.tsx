import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { AppointmentTrend } from '../../types';
import Card from '../../components/Card';

interface AppointmentTrendsChartProps {
  data: AppointmentTrend[];
}

export default function AppointmentTrendsChart({ data }: AppointmentTrendsChartProps) {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-slate-900">Appointment Trends</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#64748B' }} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            }}
          />
          <Legend
            verticalAlign="top"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingBottom: '8px' }}
          />
          <Area
            type="monotone"
            dataKey="scheduled"
            stroke="#6366F1"
            fill="#EEF2FF"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="completed"
            stroke="#10B981"
            fill="#D1FAE5"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="cancelled"
            stroke="#EF4444"
            fill="#FEE2E2"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
