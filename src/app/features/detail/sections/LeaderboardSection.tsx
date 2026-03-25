import { useMemo, useState } from 'react';
import { getLeaderboards } from '@data/loaders/loadInitialData';
import { formatDate } from '@shared/utils/date';
import { EmptyState } from '@shared/ui';
import styles from './LeaderboardSection.module.css';

interface LeaderboardSectionProps {
  slug: string;
}

const medalEmojis: { [key: number]: string } = {
  1: '🥇',
  2: '🥈',
  3: '🥉'
};

type SortKey = 'rank' | 'teamName' | 'score' | 'submittedAt';
type SortOrder = 'asc' | 'desc';

export function LeaderboardSection({ slug }: LeaderboardSectionProps) {
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const leaderboards = getLeaderboards(slug);
  const currentLeaderboard = leaderboards.find(lb => lb.hackathonSlug === slug);

  const sortedEntries = useMemo(() => {
    if (!currentLeaderboard) {
      return [];
    }

    const entries = [...currentLeaderboard.entries];
    const factor = sortOrder === 'asc' ? 1 : -1;

    entries.sort((a, b) => {
      if (sortKey === 'rank') return (a.rank - b.rank) * factor;
      if (sortKey === 'score') return (a.score - b.score) * factor;
      if (sortKey === 'teamName') return a.teamName.localeCompare(b.teamName, 'ko') * factor;

      const timeA = new Date(a.submittedAt).getTime();
      const timeB = new Date(b.submittedAt).getTime();
      return (timeA - timeB) * factor;
    });

    return entries;
  }, [currentLeaderboard, sortKey, sortOrder]);

  const handleSort = (nextSortKey: SortKey) => {
    if (sortKey === nextSortKey) {
      setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortKey(nextSortKey);
    if (nextSortKey === 'teamName' || nextSortKey === 'rank') {
      setSortOrder('asc');
      return;
    }

    setSortOrder('desc');
  };

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return '↕';
    return sortOrder === 'asc' ? '▲' : '▼';
  };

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
              <th className={styles.th}>
                <button type="button" className={styles.thButton} onClick={() => handleSort('rank')}>
                  순위 <span className={styles.sortIndicator}>{sortIndicator('rank')}</span>
                </button>
              </th>
              <th className={styles.th}>
                <button type="button" className={styles.thButton} onClick={() => handleSort('teamName')}>
                  팀 이름 <span className={styles.sortIndicator}>{sortIndicator('teamName')}</span>
                </button>
              </th>
              <th className={styles.th}>
                <button type="button" className={styles.thButton} onClick={() => handleSort('score')}>
                  점수 <span className={styles.sortIndicator}>{sortIndicator('score')}</span>
                </button>
              </th>
              <th className={styles.th}>점수 상세</th>
              <th className={styles.th}>
                <button type="button" className={styles.thButton} onClick={() => handleSort('submittedAt')}>
                  제출일 <span className={styles.sortIndicator}>{sortIndicator('submittedAt')}</span>
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedEntries.map((entry) => (
              <tr key={`${entry.teamName}-${entry.submittedAt}`} className={`${styles.tr} ${styles[`rank${entry.rank}`]}`}>
                <td className={styles.td}>
                  <span className={styles.badge}>
                    {medalEmojis[entry.rank] || `#${entry.rank}`}
                  </span>
                </td>
                <td className={styles.td}>{entry.teamName}</td>
                <td className={styles.td}>
                  <span className={styles.score}>{Number(entry.score).toFixed(2)}</span>
                </td>
                <td className={styles.td}>
                  {entry.scoreBreakdown ? (
                    <div className={styles.breakdown}>
                      <span className={styles.breakdownItem}>참 {entry.scoreBreakdown.participant}</span>
                      <span className={styles.breakdownItem}>심 {entry.scoreBreakdown.judge}</span>
                    </div>
                  ) : (
                    <span className={styles.emptyBreakdown}>-</span>
                  )}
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
                <div key={`${entry.teamName}-${entry.submittedAt}`} className={styles.artifactCard}>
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
