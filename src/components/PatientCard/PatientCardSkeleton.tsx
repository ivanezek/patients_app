import styles from './PatientCardSkeleton.module.css';

export function PatientCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar} />
        <div className={styles.info}>
          <div className={styles.name} />
          <div className={styles.email} />
        </div>
        <div className={styles.button} />
      </div>
      <div className={styles.expandButton} />
    </div>
  );
}
