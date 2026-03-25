import { useState } from 'react';
import { HackathonDetail } from '../../data/types';
import { updateLeaderboard } from '../../data/loaders/loadInitialData';
import styles from './SubmitSection.module.css';

interface Props {
  hackathonSlug: string;
  detail: HackathonDetail;
}

export function SubmitSection({ hackathonSlug, detail }: Props) {
  const [teamName, setTeamName] = useState('');
  const [webUrl, setWebUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { guide, submissionUrl } = detail.sections.submit;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!teamName.trim()) {
      setError('팀 이름을 입력해주세요');
      return;
    }

    if (!webUrl.trim() && !pdfUrl.trim()) {
      setError('웹링크 또는 PDF URL 중 최소 하나를 입력해주세요');
      return;
    }

    // Validate URLs
    const isValidUrl = (url: string) => {
      try {
        new URL(url);
        return true;
      } catch {
        return false;
      }
    };

    if (webUrl && !isValidUrl(webUrl)) {
      setError('유효한 웹링크를 입력해주세요');
      return;
    }

    if (pdfUrl && !isValidUrl(pdfUrl)) {
      setError('유효한 PDF URL을 입력해주세요');
      return;
    }

    // Update leaderboard with new submission
    const currentLeaderboards = JSON.parse(localStorage.getItem('leaderboards') || '[]');
    let leaderboardIndex = currentLeaderboards.findIndex(
      (lb: any) => lb.hackathonSlug === hackathonSlug
    );

    const newEntry = {
      rank: 1,
      teamName: teamName.trim(),
      score: 85,
      submittedAt: new Date().toISOString(),
      scoreBreakdown: {
        participant: Math.floor(Math.random() * 30) + 70,
        judge: Math.floor(Math.random() * 30) + 70,
      },
      artifacts: {
        webUrl: webUrl || '',
        pdfUrl: pdfUrl || '',
        planTitle: `${teamName.trim()} 기획서`,
      },
    };

    if (leaderboardIndex >= 0) {
      // Add or update entry
      const existingIndex = currentLeaderboards[leaderboardIndex].entries.findIndex(
        (e: any) => e.teamName === teamName.trim()
      );
      if (existingIndex >= 0) {
        currentLeaderboards[leaderboardIndex].entries[existingIndex] = newEntry;
      } else {
        currentLeaderboards[leaderboardIndex].entries.push(newEntry);
      }
      currentLeaderboards[leaderboardIndex].entries.sort((a: any, b: any) => b.score - a.score);
      currentLeaderboards[leaderboardIndex].entries = currentLeaderboards[leaderboardIndex].entries.map(
        (entry: any, index: number) => ({ ...entry, rank: index + 1 })
      );
      currentLeaderboards[leaderboardIndex].updatedAt = new Date().toISOString();
    } else {
      // Create new leaderboard
      currentLeaderboards.push({
        hackathonSlug,
        updatedAt: new Date().toISOString(),
        entries: [newEntry],
      });
    }

    localStorage.setItem('leaderboards', JSON.stringify(currentLeaderboards));

    // Store submission
    const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
    submissions.push({
      id: Date.now(),
      hackathonSlug,
      teamName: teamName.trim(),
      webUrl,
      pdfUrl,
      submittedAt: new Date().toISOString(),
    });
    localStorage.setItem('submissions', JSON.stringify(submissions));

    setSubmitted(true);
    setTimeout(() => {
      setTeamName('');
      setWebUrl('');
      setPdfUrl('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className={styles.container}>
      <div className={styles.guideCard}>
        <h3 className={styles.guideTitle}>📋 제출 가이드</h3>
        <ul className={styles.guideList}>
          {guide.map((item, index) => (
            <li key={index}>
              <span className={styles.bullet}>{index + 1}</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>팀 이름 *</label>
          <input
            type="text"
            className={styles.input}
            placeholder="팀 이름을 입력해주세요"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>웹링크</label>
          <input
            type="url"
            className={styles.input}
            placeholder="https://example.vercel.app"
            value={webUrl}
            onChange={(e) => setWebUrl(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>PDF URL</label>
          <input
            type="url"
            className={styles.input}
            placeholder="https://example.com/solution.pdf"
            value={pdfUrl}
            onChange={(e) => setPdfUrl(e.target.value)}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {submitted && <div className={styles.success}>제출이 완료되었습니다! 🎉</div>}

        <button
          type="submit"
          className={`${styles.submitBtn} ${submitted ? styles.success : ''} ${error ? styles.error : ''}`}
          disabled={submitted}
        >
          {submitted ? '확인 중...' : '제출하기'}
        </button>
      </form>
    </div>
  );
}
