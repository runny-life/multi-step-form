import { useEffect, useReducer, useRef } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar.jsx';
import StepAddons from '@/components/StepAddons/StepAddons';
import StepInfo from '@/components/StepInfo/StepInfo';
import StepPlan from '@/components/StepPlan/StepPlan';
import StepSummary from '@/components/StepSummary/StepSummary';
import StepThanks from '@/components/StepThanks/StepThanks';
import { STEPS } from '@/data/steps';
import { ACTIONS, formReducer, initialState } from '@/state/formReducer';
import styles from './App.module.scss';

export default function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step } = state;

  const previousStep = useRef(step);

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    document.getElementById('step-title')?.focus();
  }, [step]);

  const goToStep = (nextStep) => dispatch({ type: ACTIONS.GO_TO_STEP, step: nextStep });
  const handleNext = () => goToStep(step + 1);
  const handleBack = () => goToStep(step - 1);
  const handleChangePlan = () => goToStep(STEPS.PLAN);

  const handleInfoChange = (field, value) => dispatch({ type: ACTIONS.SET_INFO, field, value });
  const handlePlanChange = (planId) => dispatch({ type: ACTIONS.SET_PLAN, planId });
  const handleBillingChange = (billing) => dispatch({ type: ACTIONS.SET_BILLING, billing });
  const handleAddonToggle = (addonId) => dispatch({ type: ACTIONS.TOGGLE_ADDON, addonId });

  const renderStep = () => {
    switch (step) {
      case STEPS.INFO:
        return <StepInfo info={state.info} onChange={handleInfoChange} onNext={handleNext} />;
      case STEPS.PLAN:
        return (
          <StepPlan
            planId={state.planId}
            billing={state.billing}
            onPlanChange={handlePlanChange}
            onBillingChange={handleBillingChange}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case STEPS.ADDONS:
        return (
          <StepAddons
            addonIds={state.addonIds}
            billing={state.billing}
            onToggle={handleAddonToggle}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case STEPS.SUMMARY:
        return (
          <StepSummary
            planId={state.planId}
            addonIds={state.addonIds}
            billing={state.billing}
            onChangePlan={handleChangePlan}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case STEPS.THANKS:
        return <StepThanks />;
      default:
        return null;
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <Sidebar currentStep={step} />
        <div className={styles.form}>{renderStep()}</div>
      </div>
    </main>
  );
}
