import { useEffect } from 'react';
import { usePatients } from '@/store/patientsContext';
import { fetchPatients } from '@/api/patients';

/**
 * Hook para cargar los pacientes al montar el componente
 */
export function useFetchPatients() {
  const { state, dispatch } = usePatients();

  useEffect(() => {
    const loadPatients = async () => {
      dispatch({ type: 'FETCH_START' });
      try {
        const patients = await fetchPatients();
        dispatch({ type: 'FETCH_SUCCESS', payload: patients });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Error desconocido';
        dispatch({ type: 'FETCH_ERROR', payload: message });
      }
    };

    loadPatients();
  }, [dispatch]);

  return state;
}
