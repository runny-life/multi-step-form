import StepLayout from '@/components/StepLayout/StepLayout';
import { ADDONS } from '@/data/pricing';
import { STEPS } from '@/data/steps';
import { formatPrice } from '@/utils/format';
import styles from './StepAddons.module.scss';

export default function StepAddons({ addonIds, billing, onToggle, onNext, onBack }) {
  return (
    <StepLayout
      title="Pick add-ons"
      description="Add-ons help enhance your gaming experience."
      step={STEPS.ADDONS}
      onSubmit={onNext}
      onBack={onBack}
    >
      <fieldset className={styles.addons}>
        <legend className={styles.legend}>Add-ons</legend>
        {ADDONS.map((addon) => (
          <label key={addon.id} className={styles.card}>
            <input
              type="checkbox"
              name="addons"
              value={addon.id}
              className={styles.input}
              checked={addonIds.includes(addon.id)}
              onChange={() => onToggle(addon.id)}
            />
            <span className={styles.box} aria-hidden="true" />
            <span className={styles.info}>
              <span className={styles.name}>{addon.name}</span>
              <span className={styles.description}>{addon.description}</span>
            </span>
            <span className={styles.price}>+{formatPrice(addon.price[billing], billing)}</span>
          </label>
        ))}
      </fieldset>
    </StepLayout>
  );
}
