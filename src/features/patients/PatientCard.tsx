import { memo } from 'react';
import { Phone, Calendar, CalendarClock, Stethoscope } from 'lucide-react';
import type { Patient } from '../../types';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import { formatDate } from '../../utils/formatDate';

interface PatientCardProps {
  patient: Patient;
}

export default memo(function PatientCard({ patient }: PatientCardProps) {
  return (
    <Card className="hover:border-primary-200 transition-colors">
      <div className="flex items-start gap-3">
        <Avatar name={patient.name} />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-900 truncate">{patient.name}</h3>
          <p className="text-sm text-slate-500">
            {patient.age}y, {patient.gender} — {patient.department}
          </p>
        </div>
        <Badge status={patient.status} />
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Stethoscope className="h-4 w-4 text-slate-400" />
          <span>{patient.condition}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span>Last visit: {formatDate(patient.lastVisit)}</span>
        </div>
        {patient.nextAppointment && (
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CalendarClock className="h-4 w-4 text-slate-400" />
            <span>Next: {formatDate(patient.nextAppointment)}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Phone className="h-4 w-4 text-slate-400" />
          <span>{patient.contactNumber}</span>
        </div>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500">
          Assigned to <span className="font-medium text-slate-700">{patient.assignedDoctor}</span>
        </p>
      </div>
    </Card>
  );
});
