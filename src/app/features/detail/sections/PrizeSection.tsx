import { HackathonDetail } from '../../../../data/types';
import { formatCurrency } from '../../../../shared/utils/date';
import styles from './PrizeSection.module.css';

interface PrizeSectionProps {
  detail: HackathonDetail;
}

const medalEmojis: { [key: string]: string } = {
  '1st': '🥇',
  '2nd': '🥈',
  '3rd': '🥉'
};

export function PrizeSection({ detail }: PrizeSectionProps) {
  const { items } = detail.sections.prize;

  return (
    <section className={styles.section} id="prize">
      <h3 className={styles.title}>상금</h3>
      <div className={styles.grid}>
        {items.map((item) => (
          <div key={item.place} className={`${styles.card} ${styles[item.place.toLowerCase()]}`}>
            <div className={styles.medal}>{medalEmojis[item.place]}</div>
            <p className={styles.place}>{item.place === '1st' ? '1등' : item.place === '2nd' ? '2등' : '3등'}</p>
            <p className={styles.amount}>{formatCurrency(item.amountKRW)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
