import styles from './StepNavigation.module.scss';
import { STEPS } from '@/data/steps.js';

export default function StepNavigation({ step, onBack }) {
  const isFirst = step === STEPS.INFO;
  const isLast = step === STEPS.SUMMARY;

  return (
    <div className={styles.nav}>
      {!isFirst && (
        <button type="button" className={styles.back} onClick={onBack}>
          Go Back
        </button>
      )}
      <button type="submit" className={`${styles.next} ${isLast ? styles.confirm : ''}`}>
        {isLast ? 'Confirm' : 'Next Step'}
      </button>
    </div>
  );
}
