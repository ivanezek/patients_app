import { useEffect, useState } from 'react';
import { ToastType } from './ToastContext';
import styles from './Toast.module.css';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export function Toast({ message, type, onClose, actionLabel, onAction }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animación de entrada
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); 
  };

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${isVisible ? styles.visible : ''}`}
      role="alert"
      aria-live="polite"
    >
      <div className={styles.content}>
        <span className={styles.icon}>{getIcon(type)}</span>
        <span className={styles.message}>{message}</span>
        {actionLabel && onAction && (
          <button
            className={styles.actionButton}
            onClick={() => {
              onAction();
              handleClose();
            }}
            type="button"
          >
            {actionLabel}
          </button>
        )}
      </div>
      <button
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Cerrar notificación"
        type="button"
      >
        ×
      </button>
    </div>
  );
}

function getIcon(type: ToastType): string {
  switch (type) {
    case 'success':
      return '✓';
    case 'error':
      return '✕';
    case 'info':
      return 'ℹ';
    default:
      return '';
  }
}
