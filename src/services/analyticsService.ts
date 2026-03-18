import {
  monthlyVisits,
  departmentData,
  statusDistribution,
  appointmentTrends,
} from '../mocks/analytics';
import type {
  MonthlyVisitData,
  DepartmentData,
  StatusDistribution,
  AppointmentTrend,
} from '../types';

function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMonthlyVisits(): Promise<MonthlyVisitData[]> {
  await delay();
  return monthlyVisits;
}

export async function getDepartmentDistribution(): Promise<DepartmentData[]> {
  await delay(300);
  return departmentData;
}

export async function getStatusDistribution(): Promise<StatusDistribution[]> {
  await delay(350);
  return statusDistribution;
}

export async function getAppointmentTrends(): Promise<AppointmentTrend[]> {
  await delay(300);
  return appointmentTrends;
}
