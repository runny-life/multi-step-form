import BillingSwitch from '@/components/BillingSwitch/BillingSwitch';
import StepLayout from '@/components/StepLayout/StepLayout';
import { BILLING, PLANS } from '@/data/pricing';
import { STEPS } from '@/data/steps';
import { formatPrice } from '@/utils/format';
import styles from './StepPlan.module.scss';

export default function StepPlan({
  planId,
  billing,
  onPlanChange,
  onBillingChange,
  onNext,
  onBack,
}) {
  const isYearly = billing === BILLING.YEARLY;

  return (
    <StepLayout
      title="Select your plan"
      description="You have the option of monthly or yearly billing."
      step={STEPS.PLAN}
      onSubmit={onNext}
      onBack={onBack}
    >
      <fieldset className={styles.plans}>
        <legend className={styles.legend}>Plan</legend>
        {PLANS.map((plan) => (
          <label key={plan.id} className={styles.card}>
            <input
              type="radio"
              name="plan"
              value={plan.id}
              className={styles.input}
              checked={plan.id === planId}
              onChange={() => onPlanChange(plan.id)}
            />
            <img src={plan.icon} alt="" width="40" height="40" className={styles.icon} />
            <span className={styles.info}>
              <span className={styles.name}>{plan.name}</span>
              <span className={styles.price}>{formatPrice(plan.price[billing], billing)}</span>
              {isYearly && <span className={styles.bonus}>2 months free</span>}
            </span>
          </label>
        ))}
      </fieldset>

      <BillingSwitch billing={billing} onChange={onBillingChange} />
    </StepLayout>
  );
}
