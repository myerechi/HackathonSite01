import { HackathonDetail } from '../../../../data/types';
import styles from './InfoSection.module.css';

interface InfoSectionProps {
  detail: HackathonDetail;
}

export function InfoSection({ detail }: InfoSectionProps) {
  const { notice, links } = detail.sections.info;

  return (
    <section className={styles.section} id="info">
      <h3 className={styles.title}>안내</h3>
      
      {notice.length > 0 && (
        <div className={styles.notice}>
          <h4 className={styles.noticeTitle}>📢 공지사항</h4>
          <ul className={styles.noticeList}>
            {notice.map((item, idx) => (
              <li key={idx} className={styles.noticeItem}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.links}>
        <h4 className={styles.linksTitle}>📎 관련 링크</h4>
        <div className={styles.linkGrid}>
          {links.rules && (
            <a href={links.rules} target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
              <span className={styles.icon}>📋</span>
              <span className={styles.label}>규정</span>
            </a>
          )}
          {links.faq && (
            <a href={links.faq} target="_blank" rel="noopener noreferrer" className={styles.linkCard}>
              <span className={styles.icon}>❓</span>
              <span className={styles.label}>FAQ</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
