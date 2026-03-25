import { Link, useLocation } from 'react-router-dom';
import styles from './TopNav.module.css';

export function TopNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');
  const isHome = location.pathname === '/';
  const isHackathons = isActive('/hackathons') && !isHome;
  const isCamp = isActive('/camp');
  const isRankings = isActive('/rankings');

  return (
    <nav className={styles.nav} aria-label="주요 메뉴">
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">⚡</span>
          VibeCoder
        </Link>

        <ul className={styles.menu}>
          <li>
            <Link
              to="/"
              className={`${styles.menuLink} ${isHome ? styles.active : ''}`}
              aria-current={isHome ? 'page' : undefined}
            >
              메인
            </Link>
          </li>
          <li>
            <Link
              to="/hackathons"
              className={`${styles.menuLink} ${isHackathons ? styles.active : ''}`}
              aria-current={isHackathons ? 'page' : undefined}
            >
              해커톤 보기
            </Link>
          </li>
          <li>
            <Link
              to="/camp"
              className={`${styles.menuLink} ${isCamp ? styles.active : ''}`}
              aria-current={isCamp ? 'page' : undefined}
            >
              팀 찾기
            </Link>
          </li>
          <li>
            <Link
              to="/rankings"
              className={`${styles.menuLink} ${isRankings ? styles.active : ''}`}
              aria-current={isRankings ? 'page' : undefined}
            >
              랭킹 보기
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
