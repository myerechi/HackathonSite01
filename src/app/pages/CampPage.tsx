import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Team } from '../../data/types';
import { getTeams, addTeam } from '../../data/loaders/loadInitialData';
import { LoadingState, EmptyState } from '../../shared/ui';
import styles from './CampPage.module.css';

export function CampPage() {
  const [searchParams] = useSearchParams();
  const hackathonFilter = searchParams.get('hackathon');

  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    intro: '',
    isOpen: true,
    lookingFor: [] as string[],
    contactUrl: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setTimeout(() => {
      const allTeams = getTeams(hackathonFilter || undefined);
      setTeams(allTeams);
      setLoading(false);
    }, 300);
  }, [hackathonFilter]);

  const roleOptions = ['Frontend', 'Backend', 'ML Engineer', 'Designer', 'PM', 'DevOps'];

  const handleToggleRole = (role: string) => {
    setFormData(prev => ({
      ...prev,
      lookingFor: prev.lookingFor.includes(role)
        ? prev.lookingFor.filter(r => r !== role)
        : [...prev.lookingFor, role],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim()) {
      setError('팀 이름을 입력해주세요');
      return;
    }

    if (!formData.intro.trim()) {
      setError('팀 소개를 입력해주세요');
      return;
    }

    if (!formData.contactUrl.trim()) {
      setError('연락처 URL을 입력해주세요');
      return;
    }

    try {
      new URL(formData.contactUrl);
    } catch {
      setError('유효한 URL을 입력해주세요');
      return;
    }

    const newTeam = addTeam({
      teamCode: `T-${Date.now()}`,
      hackathonSlug: hackathonFilter || 'daker-handover-2026-03',
      name: formData.name,
      isOpen: formData.isOpen,
      memberCount: 1,
      lookingFor: formData.lookingFor,
      intro: formData.intro,
      contact: { type: 'link', url: formData.contactUrl },
    });

    setTeams(prev => [...prev, newTeam]);
    setFormData({
      name: '',
      intro: '',
      isOpen: true,
      lookingFor: [],
      contactUrl: '',
    });
    setSuccess('팀이 생성되었습니다! 🎉');
    setShowForm(false);

    setTimeout(() => setSuccess(''), 3000);
  };

  if (loading) return <LoadingState />;

  return (
    <div className={styles.container}>
      <div className={styles.headerSection}>
        <h1 className={styles.title}>👥 팀 모집</h1>
        <p className={styles.subtitle}>
          {hackathonFilter ? '이 해커톤의 ' : ''}팀을 찾거나 새로운 팀을 만들어보세요
        </p>
      </div>

      <button
        className={styles.createTeamBtn}
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '닫기' : '새 팀 만들기 ➕'}
      </button>

      {showForm && (
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>새 팀 생성</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>팀 이름 *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="팀 이름을 입력하세요"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>팀 소개 *</label>
              <textarea
                className={styles.textarea}
                placeholder="팀의 목표와 진행 방식을 소개해주세요"
                value={formData.intro}
                onChange={(e) => setFormData(prev => ({ ...prev, intro: e.target.value }))}
                rows={4}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>찾는 역할</label>
              <div className={styles.roleGrid}>
                {roleOptions.map(role => (
                  <button
                    key={role}
                    type="button"
                    className={`${styles.roleBtn} ${formData.lookingFor.includes(role) ? styles.selected : ''}`}
                    onClick={() => handleToggleRole(role)}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  checked={formData.isOpen}
                  onChange={(e) => setFormData(prev => ({ ...prev, isOpen: e.target.checked }))}
                  className={styles.checkbox}
                />
                <span>현재 모집 중</span>
              </label>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>연락처 URL *</label>
              <input
                type="url"
                className={styles.input}
                placeholder="https://open.kakao.com/... 또는 폼 링크"
                value={formData.contactUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, contactUrl: e.target.value }))}
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}
            {success && <div className={styles.success}>{success}</div>}

            <button type="submit" className={styles.submitBtn}>
              팀 생성하기
            </button>
          </form>
        </div>
      )}

      {teams.length === 0 ? (
        <EmptyState
          title="팀이 없습니다"
          description="첫 번째 팀을 만들어보세요!"
          action={{ label: '팀 만들기', onClick: () => setShowForm(true) }}
          icon="🤔"
        />
      ) : (
        <div className={styles.grid}>
          {teams.map(team => (
            <div key={team.teamCode} className={styles.teamCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.teamName}>{team.name}</h3>
                <span className={`${styles.status} ${team.isOpen ? styles.open : styles.closed}`}>
                  {team.isOpen ? '🟢 모집중' : '🔴 모집완료'}
                </span>
              </div>

              <p className={styles.intro}>{team.intro}</p>

              <div className={styles.info}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>팀원</span>
                  <span className={styles.value}>{team.memberCount}명</span>
                </div>
              </div>

              {team.lookingFor.length > 0 && (
                <div className={styles.roles}>
                  {team.lookingFor.map(role => (
                    <span key={role} className={styles.roleTag}>
                      {role}
                    </span>
                  ))}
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
      )}
    </div>
  );
}
