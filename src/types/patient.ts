import { z } from 'zod';

// Zod schema para validación de pacientes (según la API real)
// Con manejo robusto de datos inconsistentes
export const patientSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatar: z
    .union([z.string(), z.null(), z.any()])
    .optional()
    .transform((val) => (typeof val === 'string' ? val : undefined)),
  description: z
    .union([z.string(), z.null(), z.any()])
    .optional()
    .transform((val) => (typeof val === 'string' ? val : undefined)),
  website: z
    .union([z.string(), z.null(), z.any()])
    .optional()
    .transform((val) => (typeof val === 'string' ? val : undefined)),
  createdAt: z
    .union([z.string(), z.null(), z.any()])
    .optional()
    .transform((val) => (typeof val === 'string' ? val : undefined)),
});

// Schema para el array de pacientes
export const patientsArraySchema = z.array(patientSchema);

// Schema para validación de formulario
export const patientFormSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(80, 'El nombre no puede tener más de 80 caracteres'),
  description: z.string().optional(),
  website: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        val === '' ||
        /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(val),
      'URL inválida'
    ),
  avatar: z.string().optional(),
});

// Tipos TypeScript derivados de los schemas
export type Patient = z.infer<typeof patientSchema>;
export type PatientFormData = z.infer<typeof patientFormSchema>;
