import { Link, useLocation } from 'react-router-dom';
import styles from './TopNav.module.css';

export function TopNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>⚡</span>
          VibeCoder
        </Link>

        <ul className={styles.menu}>
          <li>
            <Link to="/" className={isActive('/') && location.pathname === '/' ? styles.active : ''}>
              메인
            </Link>
          </li>
          <li>
            <Link to="/hackathons" className={isActive('/hackathons') && location.pathname !== '/' ? styles.active : ''}>
              해커톤 보기
            </Link>
          </li>
          <li>
            <Link to="/camp" className={isActive('/camp') ? styles.active : ''}>
              팀 찾기
            </Link>
          </li>
          <li>
            <Link to="/rankings" className={isActive('/rankings') ? styles.active : ''}>
              랭킹 보기
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
