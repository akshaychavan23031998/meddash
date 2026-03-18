import { memo } from 'react';
import type { Patient } from '../../types';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import { formatDate } from '../../utils/formatDate';

interface PatientRowProps {
  patient: Patient;
}

export default memo(function PatientRow({ patient }: PatientRowProps) {
  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={patient.name} size="sm" />
          <div>
            <p className="font-medium text-slate-900">{patient.name}</p>
            <p className="text-xs text-slate-500">{patient.age}y, {patient.gender}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-slate-600">{patient.condition}</td>
      <td className="px-4 py-3">
        <Badge status={patient.status} />
      </td>
      <td className="hidden px-4 py-3 text-sm text-slate-600 md:table-cell">{patient.department}</td>
      <td className="hidden px-4 py-3 text-sm text-slate-600 lg:table-cell">{patient.assignedDoctor}</td>
      <td className="hidden px-4 py-3 text-sm text-slate-600 sm:table-cell">{formatDate(patient.lastVisit)}</td>
      <td className="hidden px-4 py-3 text-sm text-slate-600 xl:table-cell">{patient.contactNumber}</td>
    </tr>
  );
});
