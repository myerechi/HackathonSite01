import { HackathonDetail } from '../../../../data/types';
import styles from './EvalSection.module.css';

interface EvalSectionProps {
  detail: HackathonDetail;
}

export function EvalSection({ detail }: EvalSectionProps) {
  const { metricName, description, limits } = detail.sections.eval;

  return (
    <section className={styles.section} id="eval">
      <div className={styles.card}>
        <h3 className={styles.title}>평가 지표</h3>
        <div className={styles.metric}>
          <p className={styles.name}>{metricName}</p>
          <p className={styles.description}>{description}</p>
        </div>

        <div className={styles.limits}>
          <h4 className={styles.limitTitle}>제한사항</h4>
          <div className={styles.limitItem}>
            <span className={styles.label}>최대 실행 시간:</span>
            <span className={styles.value}>{limits.maxRuntimeSec}초</span>
          </div>
          <div className={styles.limitItem}>
            <span className={styles.label}>일일 제출 한도:</span>
            <span className={styles.value}>{limits.maxSubmissionsPerDay}회</span>
          </div>
        </div>

        <div className={styles.note}>
          💡 자세한 평가 기준은 규정을 참고해주세요.
        </div>
      </div>
    </section>
  );
}
