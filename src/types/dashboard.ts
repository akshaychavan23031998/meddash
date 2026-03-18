export interface DashboardMetrics {
  totalPatients: number;
  todayAppointments: number;
  monthlyRevenue: number;
  activeCases: number;
  bedOccupancyRate: number;
  averageWaitTime: number;
  patientSatisfaction: number;
  pendingFollowUps: number;
}

export interface RecentActivity {
  id: string;
  message: string;
  timestamp: string;
  type: 'appointment' | 'admission' | 'discharge' | 'alert';
}
