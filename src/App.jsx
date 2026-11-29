import { useReducer } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import StepLayout from '@/components/StepLayout/StepLayout';
import { ACTIONS, formReducer, initialState } from '@/state/formReducer';
import styles from './App.module.scss';
import StepInfo from '@/components/StepInfo/StepInfo.jsx';
import { STEPS } from '@/data/steps.js';

export default function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step } = state;

  const goToStep = (nextStep) => dispatch({ type: ACTIONS.GO_TO_STEP, step: nextStep });
  const handleNext = () => goToStep(step + 1);
  const handleBack = () => goToStep(step - 1);
  const handleInfoChange = (field, value) => dispatch({ type: ACTIONS.SET_INFO, field, value });

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <Sidebar currentStep={step} />
        <div className={styles.form}>
          {step === STEPS.INFO ? (
            <StepInfo info={state.info} onChange={handleInfoChange} onNext={handleNext} />
          ) : (
            <StepLayout
              title={`Step ${step + 1}`}
              description="Заглушка"
              step={step}
              onSubmit={handleNext}
              onBack={handleBack}
            />
          )}
        </div>
      </div>
    </main>
  );
}
