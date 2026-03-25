import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Leaderboard } from '@data/types';
import { getLeaderboards } from '@data/loaders/loadInitialData';
import { LoadingState, EmptyState } from '@shared/ui';
import { formatDate } from '@shared/utils/date';
import styles from './RankingsPage.module.css';

export function RankingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHackathon, setSelectedHackathon] = useState<string | null>(null);
  const requestedHackathon = searchParams.get('hackathon');

  useEffect(() => {
    const data = getLeaderboards();
    setLeaderboards(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (leaderboards.length === 0) {
      if (selectedHackathon !== null) {
        setSelectedHackathon(null);
      }
      return;
    }

    const hasSelectedHackathon = Boolean(
      selectedHackathon && leaderboards.some((leaderboard) => leaderboard.hackathonSlug === selectedHackathon),
    );

    if (!hasSelectedHackathon) {
      const fallbackHackathon =
        requestedHackathon && leaderboards.some((leaderboard) => leaderboard.hackathonSlug === requestedHackathon)
          ? requestedHackathon
          : leaderboards[0].hackathonSlug;

      setSelectedHackathon(fallbackHackathon);
      return;
    }

    if (selectedHackathon && requestedHackathon !== selectedHackathon) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('hackathon', selectedHackathon);
      setSearchParams(nextParams, { replace: true });
    }
  }, [leaderboards, loading, requestedHackathon, searchParams, selectedHackathon, setSearchParams]);

  if (loading) return <LoadingState />;

  const currentLeaderboard = leaderboards.find(lb => lb.hackathonSlug === selectedHackathon);

  if (leaderboards.length === 0) {
    return (
      <EmptyState
        title="랭킹이 없습니다"
        description="아직 제출한 팀이 없습니다."
        icon="🏆"
      />
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>🏆 글로벌 랭킹</h1>
        <p className={styles.subtitle}>모든 해커톤에서 최고의 성과를 거둔 팀들입니다</p>
      </div>

      {leaderboards.length > 1 && (
        <div className={styles.tabs}>
          {leaderboards.map(lb => (
            <button
              key={lb.hackathonSlug}
              className={`${styles.tab} ${selectedHackathon === lb.hackathonSlug ? styles.active : ''}`}
              aria-pressed={selectedHackathon === lb.hackathonSlug}
              onClick={() => setSelectedHackathon(lb.hackathonSlug)}
            >
              {lb.hackathonSlug}
            </button>
          ))}
        </div>
      )}

      {currentLeaderboard && currentLeaderboard.entries.length > 0 ? (
        <div className={styles.leaderboardContainer}>
          <div className={styles.updatedInfo}>
            최종 업데이트: {formatDate(currentLeaderboard.updatedAt)}
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.col1}>순위</th>
                  <th className={styles.col2}>팀</th>
                  <th className={styles.col3}>점수</th>
                  <th className={styles.col4}>상세</th>
                </tr>
              </thead>
              <tbody>
                {currentLeaderboard.entries.map((entry) => (
                  <tr key={`${entry.teamName}-${entry.submittedAt}`} className={`${styles.row} ${styles[`rank${entry.rank}`]}`}>
                    <td className={styles.col1}>
                      <div className={styles.rankBadge}>
                        {entry.rank === 1 && '🥇'}
                        {entry.rank === 2 && '🥈'}
                        {entry.rank === 3 && '🥉'}
                        {entry.rank > 3 && `#${entry.rank}`}
                      </div>
                    </td>
                    <td className={styles.col2}>
                      <div className={styles.teamInfo}>
                        <strong className={styles.teamName}>{entry.teamName}</strong>
                        <span className={styles.submitTime}>
                          {formatDate(entry.submittedAt)}
                        </span>
                      </div>
                    </td>
                    <td className={styles.col3}>
                      <div className={styles.scoreDisplay}>
                        <span className={styles.score}>{Number(entry.score).toFixed(2)}</span>
                      </div>
                    </td>
                    <td className={styles.col4}>
                      {entry.scoreBreakdown && (
                        <div className={styles.breakdown}>
                          <div className={styles.breakdownItem}>
                            <span className={styles.breakdownLabel}>참</span>
                            <span className={styles.breakdownValue}>
                              {entry.scoreBreakdown.participant}
                            </span>
                          </div>
                          <div className={styles.breakdownItem}>
                            <span className={styles.breakdownLabel}>심</span>
                            <span className={styles.breakdownValue}>
                              {entry.scoreBreakdown.judge}
                            </span>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {currentLeaderboard.entries.some(e => e.artifacts) && (
            <div className={styles.artifacts}>
              <h3 className={styles.artifactsTitle}>📎 상위팀 결과물</h3>
              <div className={styles.artifactsList}>
                {currentLeaderboard.entries.slice(0, 3).map((entry, index) => (
                  entry.artifacts && (
                    <div key={`${entry.teamName}-${entry.submittedAt}`} className={styles.artifactCard}>
                      <div className={styles.artifactRank}>
                        {index === 0 && '🥇'}
                        {index === 1 && '🥈'}
                        {index === 2 && '🥉'}
                      </div>
                      <h4 className={styles.artifactTeam}>{entry.teamName}</h4>
                      <p className={styles.artifactScore}>
                        {Number(entry.score).toFixed(2)}점
                      </p>
                      <div className={styles.artifactLinks}>
                        {entry.artifacts.webUrl && (
                          <a
                            href={entry.artifacts.webUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.artifactLink}
                          >
                            🌐 웹사이트
                          </a>
                        )}
                        {entry.artifacts.pdfUrl && (
                          <a
                            href={entry.artifacts.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.artifactLink}
                          >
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
      ) : (
        <EmptyState title="이 해커톤의 제출물이 없습니다" icon="📭" />
      )}
    </div>
  );
}
