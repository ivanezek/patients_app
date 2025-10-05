import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PatientCard } from '@/components/PatientCard/PatientCard';
import { Patient } from '@/types/patient';

describe('PatientCard', () => {
  const mockPatient: Patient = {
    id: '1',
    name: 'Juan Pérez',
    description: 'Paciente de prueba',
    website: 'https://ejemplo.com',
    createdAt: '2024-01-15T10:00:00.000Z',
  };

  it('renderiza correctamente la información del paciente', () => {
    const mockEdit = vi.fn();
    render(<PatientCard patient={mockPatient} onEdit={mockEdit} />);

    // Verificar que se muestra el nombre y descripción
    expect(screen.getByText('Juan Pérez')).toBeInTheDocument();
    expect(screen.getAllByText('Paciente de prueba')).toHaveLength(2); // Una vez en header, otra en detalles
  });

  it('expande y contrae los detalles al hacer clic', async () => {
    const user = userEvent.setup();
    const mockEdit = vi.fn();
    render(<PatientCard patient={mockPatient} onEdit={mockEdit} />);

    const expandButton = screen.getByRole('button', { name: /expandir detalles/i });

    // Inicialmente el botón debe mostrar "Ver más"
    expect(screen.getByText('Ver más')).toBeInTheDocument();

    // Expandir
    await user.click(expandButton);

    // Verificar que el botón cambió a "Ver menos"
    expect(screen.getByText('Ver menos')).toBeInTheDocument();

    // Verificar que se muestra la información expandida
    expect(screen.getByText('Descripción:')).toBeInTheDocument();
    expect(screen.getByText('Sitio web:')).toBeInTheDocument();
  });

  it('llama a onEdit cuando se hace clic en el botón de editar', async () => {
    const user = userEvent.setup();
    const mockEdit = vi.fn();
    render(<PatientCard patient={mockPatient} onEdit={mockEdit} />);

    const editButton = screen.getByRole('button', { name: /editar juan pérez/i });
    await user.click(editButton);

    expect(mockEdit).toHaveBeenCalledWith(mockPatient);
    expect(mockEdit).toHaveBeenCalledTimes(1);
  });

  it('muestra placeholder cuando no hay avatar', () => {
    const mockEdit = vi.fn();
    render(<PatientCard patient={mockPatient} onEdit={mockEdit} />);

    // Buscar el placeholder con la inicial del nombre
    const placeholder = screen.getByText('J');
    expect(placeholder).toBeInTheDocument();
  });

  it('muestra imagen de avatar cuando está disponible', () => {
    const mockEdit = vi.fn();
    const patientWithAvatar: Patient = {
      ...mockPatient,
      avatar: 'https://example.com/avatar.jpg',
    };

    render(<PatientCard patient={patientWithAvatar} onEdit={mockEdit} />);

    const avatar = screen.getByAltText('Juan Pérez');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute('src', 'https://example.com/avatar.jpg');
  });
});
