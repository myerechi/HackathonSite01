import { useState } from 'react';
import { updateLeaderboard } from '../../../../data/loaders/loadInitialData';
import styles from './SubmitSection.module.css';

interface SubmitSectionProps {
  slug: string;
}

export function SubmitSection({ slug }: SubmitSectionProps) {
  const [teamName, setTeamName] = useState('');
  const [webUrl, setWebUrl] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!teamName.trim()) {
      setError('팀 이름을 입력해주세요.');
      return;
    }

    if (!webUrl && !pdfUrl) {
      setError('최소 하나의 URL(웹사이트 또는 PDF)을 입력해주세요.');
      return;
    }

    if (webUrl && !isValidUrl(webUrl)) {
      setError('유효한 웹사이트 URL을 입력해주세요.');
      return;
    }

    if (pdfUrl && !isValidUrl(pdfUrl)) {
      setError('유효한 PDF URL을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      setTimeout(() => {
        const submission = {
          id: `submission-${Date.now()}`,
          hackathonSlug: slug,
          teamName: teamName.trim(),
          planUrl: '',
          webUrl: webUrl || '',
          pdfUrl: pdfUrl || '',
          submittedAt: new Date().toISOString()
        };

        updateLeaderboard(slug, submission);

        setTeamName('');
        setWebUrl('');
        setPdfUrl('');
        setSuccess(true);

        setTimeout(() => setSuccess(false), 3000);
      }, 500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.section} id="submit">
      <h3 className={styles.title}>제출</h3>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>팀 이름 *</label>
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="팀의 이름을 입력하세요"
            className={styles.input}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>웹사이트 URL</label>
          <input
            type="text"
            value={webUrl}
            onChange={(e) => setWebUrl(e.target.value)}
            placeholder="https://example.com"
            className={styles.input}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>PDF URL</label>
          <input
            type="text"
            value={pdfUrl}
            onChange={(e) => setPdfUrl(e.target.value)}
            placeholder="https://example.com/solution.pdf"
            className={styles.input}
            disabled={isSubmitting}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>✓ 제출되었습니다!</div>}

        <button
          type="submit"
          className={styles.button}
          disabled={isSubmitting}
        >
          {isSubmitting ? '제출 중...' : '제출하기'}
        </button>
      </form>
    </section>
  );
}
