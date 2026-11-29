import { BILLING } from '@/data/pricing';
import styles from './BillingSwitch.module.scss';

export default function BillingSwitch({ billing, onChange }) {
  const isYearly = billing === BILLING.YEARLY;

  const handleClick = () => onChange(isYearly ? BILLING.MONTHLY : BILLING.YEARLY);

  return (
    <div className={styles.wrapper}>
      <span className={`${styles.label} ${!isYearly ? styles.active : ''}`}>Monthly</span>
      <button
        type="button"
        role="switch"
        aria-checked={isYearly}
        aria-label="Yearly billing"
        className={styles.switch}
        onClick={handleClick}
      />
      <span className={`${styles.label} ${isYearly ? styles.active : ''}`}>Yearly</span>
    </div>
  );
}
