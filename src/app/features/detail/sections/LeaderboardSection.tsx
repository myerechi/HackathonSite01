import { HackathonDetail, Leaderboard } from '../../../../data/types';
import { getLeaderboards } from '../../../../data/loaders/loadInitialData';
import { formatDate } from '../../../../shared/utils/date';
import { EmptyState } from '../../../../shared/ui';
import styles from './LeaderboardSection.module.css';

interface LeaderboardSectionProps {
  detail: HackathonDetail;
  slug: string;
}

const medalEmojis: { [key: number]: string } = {
  1: '🥇',
  2: '🥈',
  3: '🥉'
};

export function LeaderboardSection({ detail, slug }: LeaderboardSectionProps) {
  const leaderboards = getLeaderboards(slug);
  const currentLeaderboard = leaderboards.find(lb => lb.hackathonSlug === slug);

  if (!currentLeaderboard || currentLeaderboard.entries.length === 0) {
    return (
      <section className={styles.section} id="leaderboard">
        <h3 className={styles.title}>리더보드</h3>
        <EmptyState
          icon="📊"
          title="제출된 팀이 없습니다"
          description="첫 번째 제출을 기다리고 있습니다."
        />
      </section>
    );
  }

  return (
    <section className={styles.section} id="leaderboard">
      <h3 className={styles.title}>리더보드</h3>
      <p className={styles.updated}>마지막 업데이트: {formatDate(currentLeaderboard.updatedAt)}</p>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>순위</th>
              <th className={styles.th}>팀 이름</th>
              <th className={styles.th}>점수</th>
              <th className={styles.th}>제출일</th>
            </tr>
          </thead>
          <tbody>
            {currentLeaderboard.entries.map((entry) => (
              <tr key={entry.teamName} className={`${styles.tr} ${styles[`rank${entry.rank}`]}`}>
                <td className={styles.td}>
                  <span className={styles.badge}>
                    {medalEmojis[entry.rank] || `#${entry.rank}`}
                  </span>
                </td>
                <td className={styles.td}>{entry.teamName}</td>
                <td className={styles.td}>
                  <span className={styles.score}>{entry.score}</span>
                </td>
                <td className={styles.td}>{formatDate(entry.submittedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {currentLeaderboard.entries.slice(0, 3).some(e => e.artifacts) && (
        <div className={styles.artifacts}>
          <h4 className={styles.artifactTitle}>🏆 상위 팀 결과물</h4>
          <div className={styles.artifactGrid}>
            {currentLeaderboard.entries.slice(0, 3).map((entry, idx) => (
              entry.artifacts && (
                <div key={entry.teamName} className={styles.artifactCard}>
                  <p className={styles.artifactRank}>{medalEmojis[idx + 1]} {entry.teamName}</p>
                  <div className={styles.artifactLinks}>
                    {entry.artifacts.webUrl && (
                      <a href={entry.artifacts.webUrl} target="_blank" rel="noopener noreferrer" className={styles.artifactLink}>
                        🌐 웹사이트
                      </a>
                    )}
                    {entry.artifacts.pdfUrl && (
                      <a href={entry.artifacts.pdfUrl} target="_blank" rel="noopener noreferrer" className={styles.artifactLink}>
                        📄 PDF
                      </a>
                    )}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
