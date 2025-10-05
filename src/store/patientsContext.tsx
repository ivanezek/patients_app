import { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';
import { Patient } from '@/types/patient';

// Estado del store
export interface PatientsState {
  patients: Patient[];
  loading: boolean;
  error: string | null;
}

// Acciones del reducer
export type PatientsAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Patient[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'ADD_LOCAL'; payload: Patient }
  | { type: 'UPDATE_LOCAL'; payload: { id: string; patient: Patient } };

// Estado inicial
const initialState: PatientsState = {
  patients: [],
  loading: false,
  error: null,
};

// Reducer
function patientsReducer(state: PatientsState, action: PatientsAction): PatientsState {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        loading: false,
        patients: action.payload,
        error: null,
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case 'ADD_LOCAL':
      return {
        ...state,
        patients: [action.payload, ...state.patients],
      };
    case 'UPDATE_LOCAL':
      return {
        ...state,
        patients: state.patients.map((p) =>
          p.id === action.payload.id ? action.payload.patient : p
        ),
      };
    default:
      return state;
  }
}

// Contexto
const PatientsContext = createContext<
  | {
      state: PatientsState;
      dispatch: Dispatch<PatientsAction>;
    }
  | undefined
>(undefined);

// Provider
interface PatientsProviderProps {
  children: ReactNode;
}

export function PatientsProvider({ children }: PatientsProviderProps) {
  const [state, dispatch] = useReducer(patientsReducer, initialState);

  return (
    <PatientsContext.Provider value={{ state, dispatch }}>{children}</PatientsContext.Provider>
  );
}

// Hook para usar el contexto
export function usePatients() {
  const context = useContext(PatientsContext);
  if (context === undefined) {
    throw new Error('usePatients debe ser usado dentro de un PatientsProvider');
  }
  return context;
}
