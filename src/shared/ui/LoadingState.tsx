import styles from './LoadingState.module.css';

export function LoadingState() {
  return (
    <div className={styles.container} role="status" aria-live="polite" aria-busy="true">
      <div className={styles.spinner} aria-hidden="true"></div>
      <p className={styles.text}>로딩 중...</p>
    </div>
  );
}
