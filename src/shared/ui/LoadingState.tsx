import styles from './LoadingState.module.css';

export function LoadingState() {
  return (
    <div className={styles.container}>
      <div className={styles.spinner}></div>
      <p className={styles.text}>로딩 중...</p>
    </div>
  );
}
