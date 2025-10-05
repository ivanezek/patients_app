import { useEffect, useMemo, useState } from 'react';
import { Patient } from '@/types/patient';
import { PatientCard } from '@/components/PatientCard/PatientCard';
import { PatientCardSkeleton } from '@/components/PatientCard/PatientCardSkeleton';
import { PatientFormModal } from '@/components/PatientForm/PatientFormModal';
import styles from './PatientList.module.css';

interface PatientListProps {
  patients: Patient[];
  loading: boolean;
  error: string | null;
}

export function PatientList({ patients, loading, error }: PatientListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name_asc' | 'name_desc' | 'date_desc' | 'date_asc'>(
    'name_asc'
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  useEffect(() => {
    const handler = () => {
      setPage(1);
      const anchor = document.getElementById('top');
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
    };
    // Cast para el tipo de evento personalizado
    window.addEventListener('go-to-first-page' as unknown as string, handler as EventListener);
    return () =>
      window.removeEventListener('go-to-first-page' as unknown as string, handler as EventListener);
  }, []);

  const handleAddPatient = () => {
    setSelectedPatient(null);
    setIsModalOpen(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPatient(null);
  };

  const processed = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = patients;
    if (q) {
      list = list.filter((p) =>
        [p.name, p.description, p.website, p.id]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(q))
      );
    }

    const byDate = (val?: string) => (val ? new Date(val).getTime() : 0);
    const isLocal = (p: Patient) => p.id?.startsWith?.('local-');
    list = [...list].sort((a, b) => {
      // Regla: los creados localmente van primero
      if (isLocal(a) && !isLocal(b)) return -1;
      if (!isLocal(a) && isLocal(b)) return 1;
      switch (sortBy) {
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'date_desc':
          return byDate(b.createdAt) - byDate(a.createdAt);
        case 'date_asc':
          return byDate(a.createdAt) - byDate(b.createdAt);
        case 'name_asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    const slice = list.slice(start, end);
    return { slice, total, totalPages, current };
  }, [patients, query, sortBy, page, pageSize]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setPage(1);
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as typeof sortBy);
    setPage(1);
  };

  const handlePageSize = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorCard}>
          <svg
            className={styles.errorIcon}
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 8v4M12 16h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h2 className={styles.errorTitle}>Error al cargar los pacientes</h2>
          <p className={styles.errorMessage}>{error}</p>
          <button className={styles.retryButton} onClick={() => window.location.reload()}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Gestión de Pacientes</h1>
          <p className={styles.subtitle}>
            {loading ? 'Cargando...' : `${patients.length} pacientes registrados`}
          </p>
        </div>
        <div className={styles.controls}>
          <input
            type="search"
            placeholder="Buscar por nombre, descripción, web o ID..."
            value={query}
            onChange={handleSearch}
            className={styles.search}
            aria-label="Buscar pacientes"
          />
          <select
            value={sortBy}
            onChange={handleSort}
            className={styles.select}
            aria-label="Ordenar"
          >
            <option value="name_asc">Nombre (A-Z)</option>
            <option value="name_desc">Nombre (Z-A)</option>
            <option value="date_desc">Más nuevos</option>
            <option value="date_asc">Más antiguos</option>
          </select>
          <select
            value={pageSize}
            onChange={handlePageSize}
            className={styles.select}
            aria-label="Tamaño de página"
          >
            <option value={8}>8</option>
            <option value={16}>16</option>
            <option value={24}>24</option>
            <option value={32}>32</option>
          </select>
          <button className={styles.addButton} onClick={handleAddPatient} disabled={loading}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 4v12M4 10h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span>Agregar Paciente</span>
          </button>
        </div>
      </header>

      <div className={styles.grid}>
        {loading ? (
          // Mostrar skeletons mientras carga (según tamaño de página)
          Array.from({ length: pageSize }).map((_, index) => (
            <PatientCardSkeleton key={index} />
          ))
        ) : processed.total === 0 ? (
          <div className={styles.emptyState}>
            <svg
              className={styles.emptyIcon}
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2 className={styles.emptyTitle}>Sin resultados</h2>
            <p className={styles.emptyMessage}>Ajustá la búsqueda o filtros.</p>
          </div>
        ) : (
          processed.slice.map((patient) => (
            <PatientCard key={patient.id} patient={patient} onEdit={handleEditPatient} />
          ))
        )}
      </div>

      {!loading && processed.total > 0 && (
        <nav className={styles.pagination} aria-label="Paginación de pacientes">
          <button
            className={styles.pageButton}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={processed.current === 1}
            aria-label="Página anterior"
          >
            ‹
          </button>
          <span className={styles.pageInfo}>
            Página {processed.current} de {processed.totalPages}
          </span>
          <button
            className={styles.pageButton}
            onClick={() => setPage((p) => Math.min(processed.totalPages, p + 1))}
            disabled={processed.current === processed.totalPages}
            aria-label="Página siguiente"
          >
            ›
          </button>
        </nav>
      )}

      <PatientFormModal isOpen={isModalOpen} onClose={handleCloseModal} patient={selectedPatient} />
    </div>
  );
}
