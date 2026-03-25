import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>페이지를 찾을 수 없습니다</h2>
        <p className={styles.message}>
          요청하신 페이지가 존재하지 않거나 주소가 잘못되었습니다.
        </p>
        <button className={styles.button} onClick={() => navigate('/')}>
          메인으로 돌아가기
        </button>
      </div>
      <div className={styles.animation}>
        <div className={styles.float1}>😕</div>
        <div className={styles.float2}>🔍</div>
      </div>
    </div>
  );
}
