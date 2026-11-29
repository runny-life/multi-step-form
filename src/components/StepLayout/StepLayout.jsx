import styles from './StepLayout.module.scss';
import StepNavigation from '@/components/StepNavigation/StepNavigation';
import { STEPS } from '@/data/steps';

export default function StepLayout({ title, description, step, onSubmit, onBack, children }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(event);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children}
      </div>
      {step !== STEPS.THANKS && <StepNavigation step={step} onBack={onBack} />}
    </form>
  );
}
