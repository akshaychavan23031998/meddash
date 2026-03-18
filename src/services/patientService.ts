import { patients } from '../mocks/patients';
import type { Patient } from '../types';

function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getPatients(): Promise<Patient[]> {
  await delay();
  return patients;
}
