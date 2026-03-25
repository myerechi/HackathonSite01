import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Hackathon } from '../../data/types';
import { getHackathons } from '../../data/loaders/loadInitialData';
import styles from './HomePage.module.css';

export function HomePage() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setHackathons(getHackathons());
      setLoading(false);
    }, 300);
  }, []);

  const ongoingHackathons = hackathons.filter(h => h.status === 'ongoing').slice(0, 2);

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            <span className={styles.highlight}>VibeCoder</span>
            <br />
            해커톤 플랫폼
          </h1>
          <p className={styles.subtitle}>
            전 세계 개발자들과 함께 혁신적인 아이디어를 현실로 만드세요
          </p>
          <p className={styles.description}>
            해커톤 정보 확인, 팀 모집, 제출 그리고 실시간 랭킹까지<br />
            모든 것을 한 곳에서 관리하세요
          </p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.animatedBox}>
            <div className={styles.box1}></div>
            <div className={styles.box2}></div>
            <div className={styles.box3}></div>
          </div>
        </div>
      </section>

      {/* CTA Cards */}
      <section className={styles.ctaSection}>
        <h2 className={styles.sectionTitle}>어디서 시작할까요?</h2>
        <div className={styles.ctaGrid}>
          <Link to="/hackathons" className={`${styles.ctaCard} ${styles.primary}`}>
            <div className={styles.icon}>🚀</div>
            <h3>해커톤 보기</h3>
            <p>진행 중이거나 예정된<br />모든 해커톤을 확인하세요</p>
            <span className={styles.arrow}>→</span>
          </Link>

          <Link to="/camp" className={`${styles.ctaCard} ${styles.secondary}`}>
            <div className={styles.icon}>👥</div>
            <h3>팀 찾기</h3>
            <p>같이 프로젝트를<br />진행할 팀원을 찾아보세요</p>
            <span className={styles.arrow}>→</span>
          </Link>

          <Link to="/rankings" className={`${styles.ctaCard} ${styles.tertiary}`}>
            <div className={styles.icon}>🏆</div>
            <h3>랭킹 보기</h3>
            <p>현재 순위와 다른 팀의<br />성적을 확인하세요</p>
            <span className={styles.arrow}>→</span>
          </Link>
        </div>
      </section>

      {/* Featured Hackathons */}
      {ongoingHackathons.length > 0 && (
        <section className={styles.featuredSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>현재 진행 중인 해커톤</h2>
            <Link to="/hackathons" className={styles.seeAll}>
              모두 보기 →
            </Link>
          </div>
          <div className={styles.featuredGrid}>
            {ongoingHackathons.map(hackathon => (
              <Link key={hackathon.slug} to={`/hackathons/${hackathon.slug}`} className={styles.featuredCard}>
                <img src={hackathon.thumbnailUrl} alt={hackathon.title} className={styles.image} />
                <div className={styles.overlay}>
                  <div className={styles.overlayContent}>
                    <h3>{hackathon.title}</h3>
                    <p>지금 참여하기 →</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.stat}>
          <div className={styles.statNumber}>{hackathons.length}</div>
          <div className={styles.statLabel}>활성 해커톤</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNumber}>지금</div>
          <div className={styles.statLabel}>참여 가능</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNumber}>∞</div>
          <div className={styles.statLabel}>가능성</div>
        </div>
      </section>
    </div>
  );
}
