import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Hackathon } from '@data/types';
import { getHackathons } from '@data/loaders/loadInitialData';
import { LoadingState, EmptyState } from '@shared/ui';
import { formatDateShort, getStatusLabel } from '@shared/utils/date';
import styles from './HackathonsPage.module.css';

type StatusFilter = 'all' | 'upcoming' | 'ongoing' | 'ended';

export function HackathonsPage() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const data = getHackathons();
    setHackathons(data);
    setLoading(false);
  }, []);

  const allTags = useMemo(
    () => Array.from(new Set(hackathons.flatMap((hackathon) => hackathon.tags))).sort((a, b) => a.localeCompare(b, 'ko')),
    [hackathons],
  );

  const filteredHackathons = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return hackathons.filter((hackathon) => {
      const matchesStatus = statusFilter === 'all' || hackathon.status === statusFilter;
      const matchesTags =
        selectedTags.length === 0
        || selectedTags.some((selectedTag) => hackathon.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase()));

      if (!query) {
        return matchesStatus && matchesTags;
      }

      const searchableText = `${hackathon.title} ${hackathon.tags.join(' ')}`.toLowerCase();
      const matchesSearch = searchableText.includes(query);
      return matchesStatus && matchesTags && matchesSearch;
    });
  }, [hackathons, searchQuery, selectedTags, statusFilter]);

  const toggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  };

  if (loading) return <LoadingState />;

  const statuses: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: '모두' },
    { value: 'upcoming', label: '예정' },
    { value: 'ongoing', label: '진행중' },
    { value: 'ended', label: '종료됨' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.emoji}>🚀</span>
          해커톤 탐색
        </h1>
        <p className={styles.subtitle}>다양한 해커톤 중에서 관심사에 맞는 것을 찾아보세요</p>
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>상태 필터</h3>
        <div className={styles.filterButtons}>
          {statuses.map(status => (
            <button
              key={status.value}
              className={`${styles.filterBtn} ${statusFilter === status.value ? styles.active : ''}`}
              onClick={() => setStatusFilter(status.value)}
            >
              {status.label}
            </button>
          ))}
        </div>

        <div className={styles.searchBox}>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="제목 또는 태그로 검색하세요"
            className={styles.searchInput}
            aria-label="해커톤 검색"
          />
        </div>

        {allTags.length > 0 && (
          <div className={styles.tagSection}>
            <h4 className={styles.tagTitle}>태그 필터</h4>
            <div className={styles.tagButtons}>
              {allTags.map((tag) => {
                const isActive = selectedTags.includes(tag);

                return (
                  <button
                    key={tag}
                    type="button"
                    className={`${styles.tagBtn} ${isActive ? styles.activeTag : ''}`}
                    onClick={() => toggleTag(tag)}
                    aria-pressed={isActive}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {filteredHackathons.length === 0 ? (
        <EmptyState
          title="해커톤이 없습니다"
          description="현재 진행 중인 해커톤이 없습니다. 곧 업데이트 될 예정입니다."
          icon="📭"
        />
      ) : (
        <div className={styles.grid}>
          {filteredHackathons.map(hackathon => (
            <Link key={hackathon.slug} to={`/hackathons/${hackathon.slug}`} className={styles.card}>
              <div className={styles.imageContainer}>
                <img src={hackathon.thumbnailUrl} alt={hackathon.title} className={styles.image} />
                <div className={styles.statusBadge} data-status={hackathon.status}>
                  {getStatusLabel(hackathon.status)}
                </div>
              </div>

              <div className={styles.content}>
                <h2 className={styles.cardTitle}>{hackathon.title}</h2>

                <div className={styles.tags}>
                  {hackathon.tags.slice(0, 3).map(tag => (
                    <span key={tag} className={styles.tag}>
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className={styles.period}>
                  <span className={styles.dateIcon}>📅</span>
                  <span>
                    {formatDateShort(hackathon.period.submissionDeadlineAt)} 마감
                  </span>
                </div>

                <div className={styles.footer}>
                  <span className={styles.cta}>자세히보기 →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
