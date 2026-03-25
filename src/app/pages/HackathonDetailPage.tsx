import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Hackathon, HackathonDetail } from '@data/types';
import { getHackathons, getHackathonDetails } from '@data/loaders/loadInitialData';
import { LoadingState, ErrorState } from '@shared/ui';
import { OverviewSection } from '../features/detail/sections/OverviewSection';
import { TeamsSection } from '../features/detail/sections/TeamsSection';
import { EvalSection } from '../features/detail/sections/EvalSection';
import { PrizeSection } from '../features/detail/sections/PrizeSection';
import { InfoSection } from '../features/detail/sections/InfoSection';
import { ScheduleSection } from '../features/detail/sections/ScheduleSection';
import { SubmitSection } from '../features/detail/sections/SubmitSection';
import { LeaderboardSection } from '../features/detail/sections/LeaderboardSection';
import styles from './HackathonDetailPage.module.css';

export function HackathonDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [hackathon, setHackathon] = useState<Hackathon | null>(null);
  const [detail, setDetail] = useState<HackathonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('overview');

  useEffect(() => {
    if (!slug) {
      setError('Invalid hackathon slug');
      setLoading(false);
      return;
    }

    const hackathonData = getHackathons().find(h => h.slug === slug);
    const detailData = getHackathonDetails(slug);

    if (!hackathonData) {
      setError('해커톤을 찾을 수 없습니다');
      setLoading(false);
      return;
    }

    if (!detailData) {
      setError('이 해커톤의 상세 정보는 아직 제공되지 않습니다');
      setLoading(false);
      return;
    }

    setHackathon(hackathonData);
    setDetail(detailData);
    setLoading(false);
  }, [slug]);

  if (loading) return <LoadingState />;

  if (error || !hackathon || !detail) {
    return (
      <ErrorState
        message={error || '해커톤 정보를 찾을 수 없습니다'}
        onRetry={() => navigate('/hackathons')}
      />
    );
  }

  const sections = [
    { id: 'overview', label: '개요', icon: '📖' },
    { id: 'teams', label: '팀', icon: '👥' },
    { id: 'eval', label: '평가', icon: '⭐' },
    { id: 'prize', label: '상금', icon: '🏆' },
    { id: 'info', label: '안내', icon: 'ℹ️' },
    { id: 'schedule', label: '일정', icon: '📅' },
    { id: 'submit', label: '제출', icon: '📤' },
    { id: 'leaderboard', label: '리더보드', icon: '📊' },
  ];

  return (
    <div className={styles.container}>
      {/* Hero */}
      <div className={styles.hero}>
        <img src={hackathon.thumbnailUrl} alt={hackathon.title} className={styles.heroImage} />
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <h1 className={styles.title}>{hackathon.title}</h1>
            <p className={styles.subtitle}>{detail.sections.overview.summary}</p>
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <nav className={styles.sectionNav} aria-label="상세 섹션 탐색">
        <div className={styles.navScroll}>
          {sections.map(section => (
            <button
              key={section.id}
              type="button"
              className={`${styles.navBtn} ${activeSection === section.id ? styles.active : ''}`}
              aria-pressed={activeSection === section.id}
              onClick={() => {
                setActiveSection(section.id);
                const element = document.getElementById(section.id);
                element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <span className={styles.navIcon} aria-hidden="true">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Sections */}
      <div className={styles.sectionsContainer}>
        <section id="overview" className={styles.section}>
          <h2 className={styles.sectionTitle}>📖 개요</h2>
          <OverviewSection detail={detail} />
        </section>

        <section id="teams" className={styles.section}>
          <h2 className={styles.sectionTitle}>👥 팀</h2>
          <TeamsSection slug={slug!} />
        </section>

        <section id="eval" className={styles.section}>
          <h2 className={styles.sectionTitle}>⭐ 평가 기준</h2>
          <EvalSection detail={detail} />
        </section>

        <section id="prize" className={styles.section}>
          <h2 className={styles.sectionTitle}>🏆 상금</h2>
          <PrizeSection detail={detail} />
        </section>

        <section id="info" className={styles.section}>
          <h2 className={styles.sectionTitle}>ℹ️ 안내</h2>
          <InfoSection detail={detail} />
        </section>

        <section id="schedule" className={styles.section}>
          <h2 className={styles.sectionTitle}>📅 일정</h2>
          <ScheduleSection detail={detail} />
        </section>

        <section id="submit" className={styles.section}>
          <h2 className={styles.sectionTitle}>📤 제출</h2>
          <SubmitSection slug={slug!} />
        </section>

        <section id="leaderboard" className={styles.section}>
          <h2 className={styles.sectionTitle}>📊 리더보드</h2>
          <LeaderboardSection slug={slug!} />
        </section>
      </div>
    </div>
  );
}
