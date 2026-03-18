import type { Patient } from '../../types';
import PatientCard from './PatientCard';

interface PatientGridProps {
  patients: Patient[];
}

export default function PatientGrid({ patients }: PatientGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {patients.map((patient) => (
        <PatientCard key={patient.id} patient={patient} />
      ))}
    </div>
  );
}
