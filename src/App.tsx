import { PatientsProvider } from '@/store/patientsContext';
import { ToastProvider } from '@/components/Toast/ToastContext';
import { PatientList } from '@/components/PatientList/PatientList';
import { useFetchPatients } from '@/hooks/useFetchPatients';

function AppContent() {
  const { patients, loading, error } = useFetchPatients();

  return <PatientList patients={patients} loading={loading} error={error} />;
}

function App() {
  return (
    <PatientsProvider>
      <ToastProvider>
        <div id="top" />
        <AppContent />
      </ToastProvider>
    </PatientsProvider>
  );
}

export default App;
