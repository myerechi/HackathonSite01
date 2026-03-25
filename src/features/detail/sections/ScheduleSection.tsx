import { HackathonDetail } from '../../data/types';
import { formatDate } from '../../shared/utils/date';
import styles from './ScheduleSection.module.css';

interface Props {
  detail: HackathonDetail;
}

export function ScheduleSection({ detail }: Props) {
  const { milestones } = detail.sections.schedule;

  return (
    <div className={styles.container}>
      <div className={styles.timeline}>
        {milestones.map((milestone, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.dot}></div>
            <div className={styles.content}>
              <h4 className={styles.milestoneName}>{milestone.name}</h4>
              <p className={styles.date}>{formatDate(milestone.at)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.note}>
        <p>
          ⏰ <strong>중요:</strong> 모든 마감 시간은 한국 시간(KST)을 기준으로 합니다. 시간대를 꼭 확인해주세요!
        </p>
      </div>
    </div>
  );
}
