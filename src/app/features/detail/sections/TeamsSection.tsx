import { HackathonDetail, Team } from '../../../../data/types';
import { getTeams } from '../../../../data/loaders/loadInitialData';
import { EmptyState } from '../../../../shared/ui';
import styles from './TeamsSection.module.css';

interface TeamsSectionProps {
  detail: HackathonDetail;
  slug: string;
}

export function TeamsSection({ detail, slug }: TeamsSectionProps) {
  const teams = getTeams(slug);

  return (
    <section className={styles.section} id="teams">
      {teams.length === 0 ? (
        <EmptyState 
          icon="👥"
          title="팀이 없습니다"
          description="팀 모집 페이지에서 팀을 만들거나 가입하세요."
          action={{
            label: '팀 모집 보기',
            onClick: () => window.location.href = '/camp?hackathon=' + slug
          }}
        />
      ) : (
        <div className={styles.grid}>
          {teams.map((team) => (
            <div key={team.teamCode} className={styles.teamCard}>
              <div className={styles.header}>
                <h3 className={styles.teamName}>{team.name}</h3>
                <span className={`${styles.status} ${team.isOpen ? styles.open : styles.closed}`}>
                  {team.isOpen ? '🟢 모집 중' : '🔴 모집 완료'}
                </span>
              </div>
              <p className={styles.intro}>{team.intro}</p>
              <div className={styles.info}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>멤버:</span>
                  <span className={styles.value}>{team.memberCount}명</span>
                </div>
                {team.lookingFor.length > 0 && (
                  <div className={styles.roles}>
                    {team.lookingFor.map((role) => (
                      <span key={role} className={styles.role}>{role}</span>
                    ))}
                  </div>
                )}
              </div>
              <a href={team.contact.url} target="_blank" rel="noopener noreferrer" className={styles.button}>
                연락하기
              </a>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
