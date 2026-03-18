import { create } from 'zustand';
import * as patientService from '../services/patientService';
import type { Patient, PatientViewMode } from '../types';

interface PatientState {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
  viewMode: PatientViewMode;
  fetchPatients: () => Promise<void>;
  setViewMode: (mode: PatientViewMode) => void;
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  isLoading: false,
  error: null,
  viewMode: 'grid',

  fetchPatients: async () => {
    // Skip if already loaded
    if (get().patients.length > 0) return;

    set({ isLoading: true, error: null });
    try {
      const patients = await patientService.getPatients();
      set({ patients, isLoading: false });
    } catch {
      set({ error: 'Failed to load patients.', isLoading: false });
    }
  },

  setViewMode: (mode) => set({ viewMode: mode }),
}));
