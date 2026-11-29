import styles from './Sidebar.module.scss';
import { SIDEBAR_STEPS, STEPS } from '@/data/steps.js';

export default function Sidebar({ currentStep }) {
  const activeStep = currentStep === STEPS.THANKS ? STEPS.SUMMARY : currentStep;

  return (
    <nav className={styles.sidebar} aria-label="Form progress">
      <ol className={styles.list}>
        {SIDEBAR_STEPS.map(({ id, label }, index) => {
          const isActive = id === activeStep;
          return (
            <li key={id} className={styles.item} aria-current={isActive ? 'step' : undefined}>
              <span
                className={`${styles.circle} ${isActive ? styles.active : ''}`}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span className={styles.text}>
                <span className={styles.stepNumber}>Step {index + 1}</span>
                <span className={styles.label}>{label}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
