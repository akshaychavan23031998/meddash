export interface MonthlyVisitData {
  month: string;
  visits: number;
}

export interface DepartmentData {
  department: string;
  patientCount: number;
}

export interface StatusDistribution {
  status: string;
  count: number;
  color: string;
}

export interface AppointmentTrend {
  week: string;
  scheduled: number;
  completed: number;
  cancelled: number;
}
