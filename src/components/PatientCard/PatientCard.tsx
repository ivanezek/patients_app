import { useState } from 'react';
import { Patient } from '@/types/patient';
import styles from './PatientCard.module.css';

interface PatientCardProps {
  patient: Patient;
  onEdit: (patient: Patient) => void;
}

export function PatientCard({ patient, onEdit }: PatientCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatarContainer}>
          {patient.avatar ? (
            <img
              src={patient.avatar}
              alt={patient.name}
              className={styles.avatar}
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.style.display = 'none';
                const placeholder = document.createElement('div');
                placeholder.className = styles.avatarPlaceholder;
                placeholder.textContent = patient.name.charAt(0).toUpperCase();
                target.parentElement?.appendChild(placeholder);
              }}
            />
          ) : (
            <div className={styles.avatarPlaceholder}>{patient.name.charAt(0).toUpperCase()}</div>
          )}
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{patient.name}</h3>
          {patient.description && <p className={styles.email}>{patient.description}</p>}
        </div>
        <button
          className={styles.editButton}
          onClick={() => onEdit(patient)}
          aria-label={`Editar ${patient.name}`}
          type="button"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.166 2.5c.442 0 .866.176 1.179.488l1.667 1.667a1.667 1.667 0 010 2.357l-9.167 9.167-4.166.833.833-4.166 9.167-9.167c.313-.312.737-.488 1.179-.488h.308zm0 1.667l-8.75 8.75-.417 2.083 2.083-.417 8.75-8.75-1.666-1.666z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      <button
        className={styles.expandButton}
        onClick={toggleExpand}
        aria-expanded={isExpanded}
        aria-label={isExpanded ? 'Contraer detalles' : 'Expandir detalles'}
        type="button"
      >
        <span>{isExpanded ? 'Ver menos' : 'Ver más'}</span>
        <svg
          className={`${styles.expandIcon} ${isExpanded ? styles.expanded : ''}`}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 7.5l5 5 5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className={`${styles.details} ${isExpanded ? styles.detailsExpanded : ''}`}>
        <div className={styles.detailsContent}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Descripción:</span>
            <span className={styles.detailValue}>{patient.description || 'No especificado'}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Sitio web:</span>
            <span className={styles.detailValue}>
              {patient.website ? (
                <a
                  href={patient.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {patient.website}
                </a>
              ) : (
                'No especificado'
              )}
            </span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Fecha de registro:</span>
            <span className={styles.detailValue}>{formatDate(patient.createdAt)}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>ID:</span>
            <span className={styles.detailValue}>{patient.id}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
