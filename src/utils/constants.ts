import type { PatientStatus } from '../types';

export const APP_NAME = 'MedDash';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  ANALYTICS: '/analytics',
  PATIENTS: '/patients',
} as const;

export const STATUS_COLORS: Record<PatientStatus, { bg: string; text: string }> = {
  Active: { bg: 'bg-emerald-100', text: 'text-emerald-700' },
  Recovered: { bg: 'bg-blue-100', text: 'text-blue-700' },
  Critical: { bg: 'bg-red-100', text: 'text-red-700' },
  'Under Observation': { bg: 'bg-amber-100', text: 'text-amber-700' },
  Discharged: { bg: 'bg-slate-100', text: 'text-slate-600' },
};
