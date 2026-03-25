import { HackathonDetail } from '../../../../data/types';
import styles from './OverviewSection.module.css';

interface OverviewSectionProps {
  detail: HackathonDetail;
}

export function OverviewSection({ detail }: OverviewSectionProps) {
  const { summary, teamPolicy } = detail.sections.overview;

  return (
    <section className={styles.section} id="overview">
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>개요</h3>
          <p className={styles.text}>{summary}</p>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>팀 정책</h3>
          <div className={styles.policyItem}>
            <span className={styles.label}>개인 참가:</span>
            <span className={styles.value}>{teamPolicy.allowSolo ? '가능' : '불가'}</span>
          </div>
          <div className={styles.policyItem}>
            <span className={styles.label}>최대 팀 크기:</span>
            <span className={styles.value}>{teamPolicy.maxTeamSize}명</span>
          </div>
        </div>
      </div>
    </section>
  );
}
