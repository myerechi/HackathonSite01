import { HackathonDetail } from '../../data/types';
import styles from './InfoSection.module.css';

interface Props {
  detail: HackathonDetail;
}

export function InfoSection({ detail }: Props) {
  const { notice, links } = detail.sections.info;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.title}>📢 공지사항</h3>
        <ul className={styles.noticeList}>
          {notice.map((item, index) => (
            <li key={index} className={styles.noticeItem}>
              <span className={styles.bullet}>•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.linksGrid}>
        {links.rules && (
          <a href={links.rules} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <span className={styles.icon}>📋</span>
            <span>규칙 보기</span>
          </a>
        )}
        {links.faq && (
          <a href={links.faq} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <span className={styles.icon}>❓</span>
            <span>자주 묻는 질문</span>
          </a>
        )}
      </div>
    </div>
  );
}
