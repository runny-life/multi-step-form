import styles from './App.module.scss';
import { useReducer } from 'react';
import { ACTIONS, formReducer, initialState } from '@/state/formReducer.js';
import SideBar from '@/components/SideBar/SideBar.jsx';
import StepNavigation from '@/components/StepNavigation/StepNavigation.jsx';
import { STEPS } from '@/data/steps.js';

export default function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step } = state;

  const goToStep = (nextStep) => dispatch({ type: ACTIONS.GO_TO_STEP, step: nextStep });

  const handleSubmit = (event) => {
    event.preventDefault();
    goToStep(step + 1);
  };

  const handleBack = () => goToStep(step - 1);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <SideBar currentStep={state.step} />
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.content}>Step {step + 1}</div>
          {step !== STEPS.THANKS && <StepNavigation step={step} onBack={handleBack} />}
        </form>
      </div>
    </main>
  );
}
