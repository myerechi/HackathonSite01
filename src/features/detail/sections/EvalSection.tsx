import { HackathonDetail } from '../../data/types';
import styles from './EvalSection.module.css';

interface Props {
  detail: HackathonDetail;
}

export function EvalSection({ detail }: Props) {
  const { metricName, description, limits } = detail.sections.eval;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.title}>{metricName}</h3>
        <p className={styles.description}>{description}</p>

        <div className={styles.limits}>
          <h4 className={styles.limitsTitle}>제한 사항</h4>
          <ul className={styles.limitsList}>
            <li>
              <span className={styles.label}>최대 실행 시간:</span>
              <span className={styles.value}>{limits.maxRuntimeSec}초</span>
            </li>
            <li>
              <span className={styles.label}>일일 최대 제출 횟수:</span>
              <span className={styles.value}>{limits.maxSubmissionsPerDay}회</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.note}>
        <p className={styles.noteText}>
          💡 <strong>팁:</strong> 평가 기준을 꼭 읽고 구현을 시작하세요. 모든 요구 사항을 만족해야 최고의 점수를 받을 수 있습니다.
        </p>
      </div>
    </div>
  );
}
