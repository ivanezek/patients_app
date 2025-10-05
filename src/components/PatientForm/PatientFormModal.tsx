import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '@/components/Modal/Modal';
import { Patient, PatientFormData, patientFormSchema } from '@/types/patient';
import { usePatients } from '@/store/patientsContext';
import { useToast } from '@/components/Toast/ToastContext';
import { createPatient, updatePatient } from '@/api/patients';
import styles from './PatientForm.module.css';

interface PatientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient?: Patient | null;
}

export function PatientFormModal({ isOpen, onClose, patient }: PatientFormModalProps) {
  const { dispatch } = usePatients();
  const { showToast } = useToast();
  const isEditing = !!patient;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: {
      name: patient?.name || '',
      description: patient?.description || '',
      website: patient?.website || '',
      avatar: patient?.avatar || '',
    },
  });

  const onSubmit = async (data: PatientFormData) => {
    try {
      if (isEditing) {
        // Actualizar paciente existente
        const updatedPatient = await updatePatient(patient.id, data);
        dispatch({
          type: 'UPDATE_LOCAL',
          payload: { id: patient.id, patient: updatedPatient },
        });
        showToast('Paciente actualizado exitosamente', 'success');
      } else {
        // Crear nuevo paciente
        const newPatient = await createPatient(data);
        dispatch({ type: 'ADD_LOCAL', payload: newPatient });
        showToast('Paciente creado exitosamente', 'success', {
          actionLabel: 'Ver',
          onAction: () => {
            window.dispatchEvent(new Event('go-to-first-page'));
          },
        });
      }
      reset();
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error desconocido';
      showToast(message, 'error');
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? 'Editar Paciente' : 'Agregar Nuevo Paciente'}
    >
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>
            Nombre <span className={styles.required}>*</span>
          </label>
          <input
            id="name"
            type="text"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            {...register('name')}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className={styles.error} role="alert">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="description" className={styles.label}>
            Descripción
          </label>
          <textarea
            id="description"
            rows={3}
            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
            {...register('description')}
            placeholder="Breve descripción del paciente"
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={errors.description ? 'description-error' : undefined}
          />
          {errors.description && (
            <span id="description-error" className={styles.error} role="alert">
              {errors.description.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="website" className={styles.label}>
            Sitio Web
          </label>
          <input
            id="website"
            type="url"
            className={`${styles.input} ${errors.website ? styles.inputError : ''}`}
            {...register('website')}
            placeholder="https://ejemplo.com"
            aria-invalid={errors.website ? 'true' : 'false'}
            aria-describedby={errors.website ? 'website-error' : undefined}
          />
          {errors.website && (
            <span id="website-error" className={styles.error} role="alert">
              {errors.website.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="avatar" className={styles.label}>
            URL del Avatar
          </label>
          <input
            id="avatar"
            type="url"
            className={`${styles.input} ${errors.avatar ? styles.inputError : ''}`}
            {...register('avatar')}
            placeholder="https://ejemplo.com/avatar.jpg"
            aria-invalid={errors.avatar ? 'true' : 'false'}
            aria-describedby={errors.avatar ? 'avatar-error' : undefined}
          />
          {errors.avatar && (
            <span id="avatar-error" className={styles.error} role="alert">
              {errors.avatar.message}
            </span>
          )}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
