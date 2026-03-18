import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { DepartmentData } from '../../types';
import Card from '../../components/Card';

interface DepartmentDistributionChartProps {
  data: DepartmentData[];
}

export default function DepartmentDistributionChart({ data }: DepartmentDistributionChartProps) {
  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-slate-900">Patients by Department</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis
            dataKey="department"
            tick={{ fontSize: 11, fill: '#64748B' }}
            angle={-20}
            textAnchor="end"
            height={60}
          />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            }}
          />
          <Bar dataKey="patientCount" fill="#6366F1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
