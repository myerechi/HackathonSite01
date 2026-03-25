import { HackathonDetail } from '../../data/types';
import styles from './OverviewSection.module.css';

interface Props {
  detail: HackathonDetail;
}

export function OverviewSection({ detail }: Props) {
  const { summary, teamPolicy } = detail.sections.overview;

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>🎯 해당 해커톤 소개</h3>
          <p className={styles.text}>{summary}</p>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>👥 팀 정책</h3>
          <ul className={styles.list}>
            <li>
              <span className={styles.label}>개인 참가:</span>
              <span className={styles.value}>
                {teamPolicy.allowSolo ? '가능' : '불가능'}
              </span>
            </li>
            <li>
              <span className={styles.label}>최대 팀 규모:</span>
              <span className={styles.value}>{teamPolicy.maxTeamSize}명</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
