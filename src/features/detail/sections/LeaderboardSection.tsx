import { useEffect, useState } from 'react';
import { LeaderboardEntry, Leaderboard } from '../../data/types';
import { formatDate } from '../../shared/utils/date';
import { EmptyState } from '../../shared/ui';
import styles from './LeaderboardSection.module.css';

interface Props {
  hackathonSlug: string;
}

export function LeaderboardSection({ hackathonSlug }: Props) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string>('');

  useEffect(() => {
    const leaderboards = JSON.parse(localStorage.getItem('leaderboards') || '[]');
    const leaderboardData = leaderboards.find((lb: Leaderboard) => lb.hackathonSlug === hackathonSlug);

    if (leaderboardData) {
      setLeaderboard(leaderboardData.entries);
      setUpdatedAt(leaderboardData.updatedAt);
    }
  }, [hackathonSlug]);

  if (leaderboard.length === 0) {
    return (
      <EmptyState
        title="리더보드가 비어있습니다"
        description="아직 제출한 팀이 없습니다. 첫 번째 제출자가 되어보세요!"
        icon="📊"
      />
    );
  }

  return (
    <div className={styles.container}>
      {updatedAt && (
        <div className={styles.updated}>
          최종 업데이트: {formatDate(updatedAt)}
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.rankCol}>순위</th>
              <th className={styles.teamCol}>팀</th>
              <th className={styles.scoreCol}>점수</th>
              <th className={styles.detailCol}>상세</th>
              <th className={styles.timeCol}>제출 시간</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((entry, index) => (
              <tr key={index} className={`${styles.row} ${styles[`rank${entry.rank}`]}`}>
                <td className={styles.rankCol}>
                  <div className={styles.rankBadge}>
                    {entry.rank === 1 && '🥇'}
                    {entry.rank === 2 && '🥈'}
                    {entry.rank === 3 && '🥉'}
                    {entry.rank > 3 && entry.rank}
                  </div>
                </td>
                <td className={styles.teamCol}>
                  <strong>{entry.teamName}</strong>
                </td>
                <td className={styles.scoreCol}>
                  <span className={styles.score}>{entry.score.toFixed(1)}</span>
                </td>
                <td className={styles.detailCol}>
                  {entry.scoreBreakdown && (
                    <div className={styles.breakdown}>
                      <div>참: {entry.scoreBreakdown.participant}</div>
                      <div>심: {entry.scoreBreakdown.judge}</div>
                    </div>
                  )}
                </td>
                <td className={styles.timeCol}>
                  {formatDate(entry.submittedAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {leaderboard.some(e => e.artifacts) && (
        <div className={styles.artifactsSection}>
          <h3 className={styles.artifactsTitle}>📎 제출 결과물</h3>
          <div className={styles.artifactsList}>
            {leaderboard.map((entry, index) => (
              entry.artifacts && (
                <div key={index} className={styles.artifactCard}>
                  <h4 className={styles.artifactTeam}>{entry.teamName}</h4>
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
    </div>
  );
}
