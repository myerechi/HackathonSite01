import { HackathonDetail } from '../../../../data/types';
import { formatDate } from '../../../../shared/utils/date';
import styles from './ScheduleSection.module.css';

interface ScheduleSectionProps {
  detail: HackathonDetail;
}

export function ScheduleSection({ detail }: ScheduleSectionProps) {
  const { milestones } = detail.sections.schedule;

  return (
    <section className={styles.section} id="schedule">
      <h3 className={styles.title}>일정</h3>
      
      <div className={styles.timeline}>
        {milestones.map((milestone, idx) => (
          <div key={idx} className={styles.timelineItem}>
            <div className={styles.dot}></div>
            <div className={styles.content}>
              <p className={styles.name}>{milestone.name}</p>
              <p className={styles.date}>{formatDate(milestone.at)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.note}>
        ⏰ 모든 시간은 한국 표준시(KST) 기준입니다.
      </div>
    </section>
  );
}
