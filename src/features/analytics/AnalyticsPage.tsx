import { useEffect, useState } from 'react';
import PageContainer from '../../components/PageContainer';
import SectionHeader from '../../components/SectionHeader';
import ErrorState from '../../components/ErrorState';
import Skeleton from '../../components/Skeleton';
import Card from '../../components/Card';
import PatientVisitsChart from './PatientVisitsChart';
import DepartmentDistributionChart from './DepartmentDistributionChart';
import StatusBreakdownChart from './StatusBreakdownChart';
import AppointmentTrendsChart from './AppointmentTrendsChart';
import * as analyticsService from '../../services/analyticsService';
import type {
  MonthlyVisitData,
  DepartmentData,
  StatusDistribution,
  AppointmentTrend,
} from '../../types';

interface AnalyticsData {
  monthlyVisits: MonthlyVisitData[];
  departmentData: DepartmentData[];
  statusData: StatusDistribution[];
  appointmentTrends: AppointmentTrend[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    setIsLoading(true);
    setError(null);
    try {
      const [monthlyVisits, departmentData, statusData, appointmentTrends] = await Promise.all([
        analyticsService.getMonthlyVisits(),
        analyticsService.getDepartmentDistribution(),
        analyticsService.getStatusDistribution(),
        analyticsService.getAppointmentTrends(),
      ]);
      setData({ monthlyVisits, departmentData, statusData, appointmentTrends });
    } catch {
      setError('Failed to load analytics data.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (error) {
    return (
      <PageContainer>
        <ErrorState message={error} onRetry={loadData} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionHeader
        title="Analytics"
        subtitle="Track trends and key metrics across your facility."
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="mb-4 h-5 w-40" />
              <Skeleton className="h-[280px] w-full" />
            </Card>
          ))}
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PatientVisitsChart data={data.monthlyVisits} />
          <DepartmentDistributionChart data={data.departmentData} />
          <StatusBreakdownChart data={data.statusData} />
          <AppointmentTrendsChart data={data.appointmentTrends} />
        </div>
      ) : null}
    </PageContainer>
  );
}
