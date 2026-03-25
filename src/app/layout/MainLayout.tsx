import { Outlet, useLocation } from 'react-router-dom';
import { TopNav } from './TopNav';
import styles from './MainLayout.module.css';

export function MainLayout() {
  const location = useLocation();

  return (
    <div className={styles.container}>
      <TopNav />
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2026 VibeCoder Hackathon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
