import styles from './App.module.scss';
import { useReducer } from 'react';
import { formReducer, initialState } from '@/state/formReducer.js';
import SideBar from '@/components/SideBar/SideBar.jsx';

export default function App() {
  const [state] = useReducer(formReducer, initialState);

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <SideBar currentStep={state.step} />
        <div className={styles.form}>
          <div className={styles.content}>Step {state.step + 1}</div>
        </div>
      </div>
    </main>
  );
}
