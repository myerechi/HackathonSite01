import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HackathonDetail, Team } from '../../data/types';
import { getTeams } from '../../data/loaders/loadInitialData';
import { EmptyState } from '../../shared/ui';
import styles from './TeamsSection.module.css';

interface Props {
  hackathonSlug: string;
  detail: HackathonDetail;
}

export function TeamsSection({ hackathonSlug, detail }: Props) {
  const [teams, setTeams] = useState<Team[]>([]);

  useEffect(() => {
    const hackathonTeams = getTeams(hackathonSlug);
    setTeams(hackathonTeams);
  }, [hackathonSlug]);

  if (teams.length === 0) {
    return (
      <EmptyState
        title="팀이 없습니다"
        description="이 해커톤에 등록된 팀이 아직 없습니다."
        action={{
          label: '팀 만들기',
          onClick: () => window.location.href = `/camp?hackathon=${hackathonSlug}`,
        }}
        icon="🤔"
      />
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {teams.map(team => (
          <div key={team.teamCode} className={styles.card}>
            <div className={styles.header}>
              <h3 className={styles.teamName}>{team.name}</h3>
              <span className={`${styles.status} ${team.isOpen ? styles.open : styles.closed}`}>
                {team.isOpen ? '모집중' : '모집완료'}
              </span>
            </div>

            <p className={styles.intro}>{team.intro}</p>

            <div className={styles.info}>
              <div className={styles.infoItem}>
                <span className={styles.label}>팀원 수</span>
                <span className={styles.value}>{team.memberCount}명</span>
              </div>
            </div>

            {team.lookingFor.length > 0 && (
              <div className={styles.lookingFor}>
                <span className={styles.label}>찾는 역할:</span>
                <div className={styles.tags}>
                  {team.lookingFor.map(role => (
                    <span key={role} className={styles.tag}>
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <a
              href={team.contact.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn}
            >
              연락하기 →
            </a>
          </div>
        ))}
      </div>

      <Link to={`/camp?hackathon=${hackathonSlug}`} className={styles.viewAll}>
        모든 팀 보기 및 팀 만들기 →
      </Link>
    </div>
  );
}
