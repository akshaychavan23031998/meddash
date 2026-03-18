import { useEffect, useState, useMemo } from 'react';
import { Search, Users } from 'lucide-react';
import PageContainer from '../../components/PageContainer';
import SectionHeader from '../../components/SectionHeader';
import ViewToggle from '../../components/ViewToggle';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';
import { SkeletonPatientCard } from '../../components/Skeleton';
import PatientGrid from './PatientGrid';
import PatientList from './PatientList';
import { usePatientStore } from '../../store/patientStore';

export default function PatientsPage() {
  const { patients, isLoading, error, viewMode, fetchPatients, setViewMode } = usePatientStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const filteredPatients = useMemo(() => {
    if (!search.trim()) return patients;
    const q = search.toLowerCase();
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.condition.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.assignedDoctor.toLowerCase().includes(q)
    );
  }, [patients, search]);

  function handleRetry() {
    usePatientStore.setState({ patients: [], error: null });
    fetchPatients();
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorState message={error} onRetry={handleRetry} />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SectionHeader
        title="Patients"
        subtitle={!isLoading ? `${filteredPatients.length} of ${patients.length} patients` : undefined}
        action={<ViewToggle viewMode={viewMode} onToggle={setViewMode} />}
      />

      {/* Search */}
      {!isLoading && patients.length > 0 && (
        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, condition, department, or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 sm:max-w-md"
          />
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonPatientCard key={i} />
          ))}
        </div>
      ) : filteredPatients.length === 0 ? (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title={search ? 'No matching patients' : 'No patients found'}
          description={
            search
              ? 'Try adjusting your search query.'
              : 'Patient records will appear here once added to the system.'
          }
          action={search ? { label: 'Clear search', onClick: () => setSearch('') } : undefined}
        />
      ) : viewMode === 'grid' ? (
        <PatientGrid patients={filteredPatients} />
      ) : (
        <PatientList patients={filteredPatients} />
      )}
    </PageContainer>
  );
}
