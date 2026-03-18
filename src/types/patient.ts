export type PatientStatus =
  | 'Active'
  | 'Recovered'
  | 'Critical'
  | 'Under Observation'
  | 'Discharged';

export type PatientViewMode = 'grid' | 'list';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contactNumber: string;
  condition: string;
  status: PatientStatus;
  lastVisit: string;
  nextAppointment?: string;
  assignedDoctor: string;
  department: string;
}
