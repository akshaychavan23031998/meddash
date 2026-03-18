import { useEffect, useState } from 'react';
import {
  Users,
  CalendarCheck,
  IndianRupee,
  HeartPulse,
  BedDouble,
  Clock,
  ThumbsUp,
  Bell,
} from 'lucide-react';
import PageContainer from '../../components/PageContainer';
import SectionHeader from '../../components/SectionHeader';
import StatCard from '../../components/StatCard';
import Card from '../../components/Card';
import ErrorState from '../../components/ErrorState';
import { SkeletonCard } from '../../components/Skeleton';
import RecentActivityList from './RecentActivityList';
import QuickActions from './QuickActions';
import NotificationPromptBanner from '../../components/NotificationPromptBanner';
import { useAuthStore } from '../../store/authStore';
import * as dashboardService from '../../services/dashboardService';
import { useNotification } from '../../hooks/useNotification';
import type { DashboardMetrics, RecentActivity } from '../../types';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [activity, setActivity] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const notification = useNotification();

  async function loadData() {
    setIsLoading(true);
    setError(null);
    try {
      const [m, a] = await Promise.all([
        dashboardService.getDashboardMetrics(),
        dashboardService.getRecentActivity(),
      ]);
      setMetrics(m);
      setActivity(a);
    } catch {
      setError('Failed to load dashboard data.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Trigger notification after data loads
  const { triggerIfReady } = notification;
  useEffect(() => {
    if (metrics && metrics.pendingFollowUps > 0) {
      triggerIfReady(
        `You have ${metrics.pendingFollowUps} patient follow-ups scheduled for today.`
      );
    }
  }, [metrics, triggerIfReady]);

  if (error) {
    return (
      <PageContainer>
        <ErrorState message={error} onRetry={loadData} />
      </PageContainer>
    );
  }

  const statCards = metrics
    ? [
        { icon: <Users className="h-5 w-5" />, label: 'Total Patients', value: metrics.totalPatients.toLocaleString(), trend: { value: 12, isPositive: true }, iconBg: 'bg-primary-100 text-primary-600' },
        { icon: <CalendarCheck className="h-5 w-5" />, label: "Today's Appointments", value: metrics.todayAppointments, trend: { value: 8, isPositive: true }, iconBg: 'bg-emerald-100 text-emerald-600' },
        { icon: <IndianRupee className="h-5 w-5" />, label: 'Monthly Revenue', value: `₹${(metrics.monthlyRevenue / 1000).toFixed(0)}K`, trend: { value: 5, isPositive: true }, iconBg: 'bg-amber-100 text-amber-600' },
        { icon: <HeartPulse className="h-5 w-5" />, label: 'Active Cases', value: metrics.activeCases, trend: { value: 3, isPositive: false }, iconBg: 'bg-rose-100 text-rose-600' },
        { icon: <BedDouble className="h-5 w-5" />, label: 'Bed Occupancy', value: `${metrics.bedOccupancyRate}%`, iconBg: 'bg-sky-100 text-sky-600' },
        { icon: <Clock className="h-5 w-5" />, label: 'Avg Wait Time', value: `${metrics.averageWaitTime} min`, iconBg: 'bg-violet-100 text-violet-600' },
        { icon: <ThumbsUp className="h-5 w-5" />, label: 'Patient Satisfaction', value: `${metrics.patientSatisfaction}%`, trend: { value: 2, isPositive: true }, iconBg: 'bg-teal-100 text-teal-600' },
        { icon: <Bell className="h-5 w-5" />, label: 'Pending Follow-ups', value: metrics.pendingFollowUps, iconBg: 'bg-orange-100 text-orange-600' },
      ]
    : [];

  return (
    <PageContainer>
      <SectionHeader
        title={`Welcome back, ${user?.displayName || 'User'}`}
        subtitle="Here's what's happening at your facility today."
      />

      {/* Notification prompt */}
      {notification.showPrompt && (
        <div className="mb-6">
          <NotificationPromptBanner
            onEnable={notification.requestPermission}
            onDismiss={notification.dismiss}
          />
        </div>
      )}

      {/* Fallback in-app notification */}
      {notification.showFallback && metrics && metrics.pendingFollowUps > 0 && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <Bell className="h-5 w-5 flex-shrink-0 text-amber-600" />
          <p className="text-sm text-amber-800">
            You have <strong>{metrics.pendingFollowUps}</strong> patient follow-ups due today.
          </p>
        </div>
      )}

      {/* Stat Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : statCards.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Quick Actions</h2>
        <QuickActions />
      </div>

      {/* Recent Activity */}
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Activity</h2>
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-3 w-1/4 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <RecentActivityList activities={activity} />
        )}
      </Card>
    </PageContainer>
  );
}
