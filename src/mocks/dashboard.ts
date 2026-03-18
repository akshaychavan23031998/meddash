import type { DashboardMetrics, RecentActivity } from '../types';

export const dashboardMetrics: DashboardMetrics = {
  totalPatients: 1284,
  todayAppointments: 42,
  monthlyRevenue: 847500,
  activeCases: 312,
  bedOccupancyRate: 78,
  averageWaitTime: 24,
  patientSatisfaction: 92,
  pendingFollowUps: 3,
};

export const recentActivity: RecentActivity[] = [
  {
    id: 'A001',
    message: 'New appointment scheduled for Aarav Sharma — Cardiology',
    timestamp: '2026-03-19T09:30:00',
    type: 'appointment',
  },
  {
    id: 'A002',
    message: 'Rahul Verma moved to Critical care — ICU Bed 12',
    timestamp: '2026-03-19T08:45:00',
    type: 'alert',
  },
  {
    id: 'A003',
    message: 'Manish Tiwari discharged — Urology',
    timestamp: '2026-03-19T08:15:00',
    type: 'discharge',
  },
  {
    id: 'A004',
    message: 'New patient admission — Sanjay Bhatt, Cardiology',
    timestamp: '2026-03-18T17:30:00',
    type: 'admission',
  },
  {
    id: 'A005',
    message: 'Lab results ready for Priya Reddy — Endocrinology',
    timestamp: '2026-03-18T16:00:00',
    type: 'alert',
  },
  {
    id: 'A006',
    message: 'Follow-up appointment completed — Kavya Nair',
    timestamp: '2026-03-18T14:20:00',
    type: 'appointment',
  },
];
