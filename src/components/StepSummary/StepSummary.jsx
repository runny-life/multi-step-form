import StepLayout from '@/components/StepLayout/StepLayout';
import { BILLING } from '@/data/pricing';
import { STEPS } from '@/data/steps';
import { calculateTotal, getSelectedAddons, getSelectedPlan } from '@/utils/calculateTotal';
import { formatPrice } from '@/utils/format';
import styles from './StepSummary.module.scss';

const BILLING_LABELS = {
  [BILLING.MONTHLY]: { name: 'Monthly', period: 'month' },
  [BILLING.YEARLY]: { name: 'Yearly', period: 'year' },
};

export default function StepSummary({ planId, addonIds, billing, onChangePlan, onNext, onBack }) {
  const plan = getSelectedPlan(planId);
  const addons = getSelectedAddons(addonIds);
  const total = calculateTotal({ planId, addonIds, billing });
  const label = BILLING_LABELS[billing];

  return (
    <StepLayout
      title="Finishing up"
      description="Double-check everything looks OK before confirming."
      step={STEPS.SUMMARY}
      onSubmit={onNext}
      onBack={onBack}
    >
      <div className={styles.summary}>
        <div className={styles.plan}>
          <div>
            <p className={styles.planName}>
              {plan.name} ({label.name})
            </p>
            <button type="button" className={styles.change} onClick={onChangePlan}>
              Change
            </button>
          </div>
          <p className={styles.planPrice}>{formatPrice(plan.price[billing], billing)}</p>
        </div>

        {addons.length > 0 && (
          <ul className={styles.addons}>
            {addons.map((addon) => (
              <li key={addon.id} className={styles.addon}>
                <span className={styles.addonName}>{addon.name}</span>
                <span className={styles.addonPrice}>
                  +{formatPrice(addon.price[billing], billing)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className={styles.total}>
        <span className={styles.totalLabel}>Total (per {label.period})</span>
        <strong className={styles.totalPrice}>+{formatPrice(total, billing)}</strong>
      </p>
    </StepLayout>
  );
}
