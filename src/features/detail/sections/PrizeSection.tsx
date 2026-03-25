import { HackathonDetail } from '../../data/types';
import { formatCurrency } from '../../shared/utils/date';
import styles from './PrizeSection.module.css';

interface Props {
  detail: HackathonDetail;
}

export function PrizeSection({ detail }: Props) {
  const { items } = detail.sections.prize;

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {items.map((item, index) => {
          const medals = ['🥇', '🥈', '🥉'];
          const medal = index < medals.length ? medals[index] : '🏅';

          return (
            <div key={item.place} className={`${styles.card} ${styles[`rank${index + 1}`]}`}>
              <div className={styles.medal}>{medal}</div>
              <h3 className={styles.place}>{item.place}</h3>
              <p className={styles.amount}>{formatCurrency(item.amountKRW)}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.note}>
        <p>
          🎉 <strong>축하합니다!</strong> 이 해커톤에 우승하면 상금을 받을 수 있습니다. 최선을 다해 참여해보세요!
        </p>
      </div>
    </div>
  );
}
