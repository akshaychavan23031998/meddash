import { dashboardMetrics, recentActivity } from '../mocks/dashboard';
import type { DashboardMetrics, RecentActivity } from '../types';

// Simulates API delay for realistic loading states
function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  await delay();
  return dashboardMetrics;
}

export async function getRecentActivity(): Promise<RecentActivity[]> {
  await delay(300);
  return recentActivity;
}
