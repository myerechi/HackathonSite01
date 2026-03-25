import { useState } from 'react';
import { addSubmission, updateLeaderboard } from '@data/loaders/loadInitialData';
import { Submission } from '@data/types';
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
  const teamNameInputId = 'submit-team-name';
  const webUrlInputId = 'submit-web-url';
  const pdfUrlInputId = 'submit-pdf-url';
  const errorMessageId = 'submit-error';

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
      await new Promise((resolve) => setTimeout(resolve, 500));

      const submission: Submission = {
        id: `submission-${Date.now()}`,
        hackathonSlug: slug,
        teamName: teamName.trim(),
        planUrl: '',
        webUrl: webUrl || '',
        pdfUrl: pdfUrl || '',
        submittedAt: new Date().toISOString(),
        score: 0,
      };

      addSubmission(submission);
      updateLeaderboard(slug, submission);

      setTeamName('');
      setWebUrl('');
      setPdfUrl('');
      setSuccess(true);

      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError('제출 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.section} id="submit">
      <h3 className={styles.title}>제출</h3>
      
      <form onSubmit={handleSubmit} className={styles.form} aria-busy={isSubmitting}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor={teamNameInputId}>팀 이름 *</label>
          <input
            id={teamNameInputId}
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="팀의 이름을 입력하세요"
            className={styles.input}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(error) && !teamName.trim()}
            aria-describedby={error ? errorMessageId : undefined}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor={webUrlInputId}>웹사이트 URL</label>
          <input
            id={webUrlInputId}
            type="text"
            value={webUrl}
            onChange={(e) => setWebUrl(e.target.value)}
            placeholder="https://example.com"
            className={styles.input}
            disabled={isSubmitting}
            aria-describedby={error ? errorMessageId : undefined}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor={pdfUrlInputId}>PDF URL</label>
          <input
            id={pdfUrlInputId}
            type="text"
            value={pdfUrl}
            onChange={(e) => setPdfUrl(e.target.value)}
            placeholder="https://example.com/solution.pdf"
            className={styles.input}
            disabled={isSubmitting}
            aria-describedby={error ? errorMessageId : undefined}
          />
        </div>

        {error && <div id={errorMessageId} className={styles.error} role="alert">{error}</div>}
        {success && <div className={styles.success} role="status">✓ 제출되었습니다!</div>}

        <button
          type="submit"
          className={styles.button}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? '제출 중...' : '제출하기'}
        </button>
      </form>
    </section>
  );
}
