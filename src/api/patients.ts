import { Patient, patientsArraySchema } from '@/types/patient';

const API_URL = 'https://63bedcf7f5cfc0949b634fc8.mockapi.io/users';
const TIMEOUT = 10000; // 10 segundos

/**
 * Wrapper para fetch con timeout y manejo de errores
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('La solicitud ha excedido el tiempo de espera');
    }
    throw error;
  }
}

/**
 * Obtiene todos los pacientes de la API
 */
export async function fetchPatients(): Promise<Patient[]> {
  try {
    const response = await fetchWithTimeout(API_URL);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    // Validar y parsear con Zod
    const result = patientsArraySchema.safeParse(data);

    if (!result.success) {
      console.error('Error de validación:', result.error);
      throw new Error('Los datos recibidos no tienen el formato esperado');
    }

    return result.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error desconocido al obtener los pacientes');
  }
}

/**
 * Simula la creación de un paciente (solo local)
 */
export async function createPatient(patient: Omit<Patient, 'id' | 'createdAt'>): Promise<Patient> {
  // Simulamos un delay de red
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulamos una probabilidad de error del 10%
  if (Math.random() < 0.1) {
    throw new Error('Error simulado al crear el paciente');
  }

  return {
    ...patient,
    id: `local-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Simula la actualización de un paciente (solo local)
 */
export async function updatePatient(
  id: string,
  updates: Partial<Omit<Patient, 'id' | 'createdAt'>>
): Promise<Patient> {
  // Simulamos un delay de red
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulamos una probabilidad de error del 10%
  if (Math.random() < 0.1) {
    throw new Error('Error simulado al actualizar el paciente');
  }

  return {
    id,
    name: updates.name || 'Paciente',
    description: updates.description,
    website: updates.website,
    avatar: updates.avatar,
    createdAt: new Date().toISOString(),
  };
}
