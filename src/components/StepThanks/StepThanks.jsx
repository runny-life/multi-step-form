import thanksIcon from '@/assets/images/icon-thank-you.svg';
import styles from './StepThanks.module.scss';

export default function StepThanks() {
  return (
    <div className={styles.thanks}>
      <img src={thanksIcon} alt="" width="56" height="56" className={styles.icon} />
      <h1 id="step-title" tabIndex={-1} className={styles.title}>
        Thank you!
      </h1>
      <p className={styles.text}>
        Thanks for confirming your subscription! We hope you have fun using our platform. If you
        ever need support, please feel free to email us at support@loremgaming.com.
      </p>
    </div>
  );
}
