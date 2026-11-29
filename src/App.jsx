import { useReducer } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import StepLayout from '@/components/StepLayout/StepLayout';
import { ACTIONS, formReducer, initialState } from '@/state/formReducer';
import styles from './App.module.scss';

export default function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step } = state;

  const goToStep = (nextStep) => dispatch({ type: ACTIONS.GO_TO_STEP, step: nextStep });
  const handleNext = () => goToStep(step + 1);
  const handleBack = () => goToStep(step - 1);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <Sidebar currentStep={step} />
        <div className={styles.form}>
          <StepLayout
            title={`Step ${step + 1}`}
            description="Заглушка"
            step={step}
            onSubmit={handleNext}
            onBack={handleBack}
          />
        </div>
      </div>
    </main>
  );
}
