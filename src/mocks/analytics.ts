import type {
  MonthlyVisitData,
  DepartmentData,
  StatusDistribution,
  AppointmentTrend,
} from '../types';

export const monthlyVisits: MonthlyVisitData[] = [
  { month: 'Apr', visits: 820 },
  { month: 'May', visits: 930 },
  { month: 'Jun', visits: 870 },
  { month: 'Jul', visits: 1020 },
  { month: 'Aug', visits: 980 },
  { month: 'Sep', visits: 1100 },
  { month: 'Oct', visits: 1050 },
  { month: 'Nov', visits: 1180 },
  { month: 'Dec', visits: 950 },
  { month: 'Jan', visits: 1250 },
  { month: 'Feb', visits: 1320 },
  { month: 'Mar', visits: 1400 },
];

export const departmentData: DepartmentData[] = [
  { department: 'Cardiology', patientCount: 245 },
  { department: 'Orthopedics', patientCount: 198 },
  { department: 'Neurology', patientCount: 156 },
  { department: 'Pulmonology', patientCount: 142 },
  { department: 'Endocrinology', patientCount: 128 },
  { department: 'General Medicine', patientCount: 210 },
  { department: 'Gastroenterology', patientCount: 95 },
  { department: 'Dermatology', patientCount: 110 },
];

export const statusDistribution: StatusDistribution[] = [
  { status: 'Active', count: 312, color: '#10B981' },
  { status: 'Recovered', count: 548, color: '#3B82F6' },
  { status: 'Critical', count: 47, color: '#EF4444' },
  { status: 'Under Observation', count: 156, color: '#F59E0B' },
  { status: 'Discharged', count: 221, color: '#94A3B8' },
];

export const appointmentTrends: AppointmentTrend[] = [
  { week: 'Week 1', scheduled: 120, completed: 105, cancelled: 8 },
  { week: 'Week 2', scheduled: 135, completed: 118, cancelled: 12 },
  { week: 'Week 3', scheduled: 142, completed: 128, cancelled: 6 },
  { week: 'Week 4', scheduled: 128, completed: 115, cancelled: 10 },
  { week: 'Week 5', scheduled: 150, completed: 135, cancelled: 7 },
  { week: 'Week 6', scheduled: 145, completed: 130, cancelled: 9 },
  { week: 'Week 7', scheduled: 160, completed: 148, cancelled: 5 },
  { week: 'Week 8', scheduled: 155, completed: 140, cancelled: 11 },
];
