import { useNavigate } from 'react-router-dom';
import { Users, BarChart3, Calendar, FileText } from 'lucide-react';
import { ROUTES } from '../../utils/constants';

const actions = [
  { label: 'View Patients', icon: Users, route: ROUTES.PATIENTS, color: 'bg-primary-100 text-primary-600' },
  { label: 'Analytics', icon: BarChart3, route: ROUTES.ANALYTICS, color: 'bg-emerald-100 text-emerald-600' },
  { label: 'Appointments', icon: Calendar, route: ROUTES.DASHBOARD, color: 'bg-amber-100 text-amber-600' },
  { label: 'Reports', icon: FileText, route: ROUTES.ANALYTICS, color: 'bg-sky-100 text-sky-600' },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => navigate(action.route)}
          className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary-200 hover:bg-primary-50"
        >
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
            <action.icon className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium text-slate-700">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
