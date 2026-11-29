import { STEPS } from '@/data/steps.js';
import { BILLING } from '@/data/pricing.js';

export const ACTIONS = {
  SET_INFO: 'SET_INFO',
  SET_BILLING: 'SET_BILLING',
  SET_PLAN: 'SET_PLAN',
  TOGGLE_ADDON: 'TOGGLE_ADDON',
  GO_TO_STEP: 'GO_TO_STEP',
};

export const initialState = {
  step: STEPS.INFO,
  info: { name: '', email: '', phone: '' },
  billing: BILLING.MONTHLY,
  planId: 'arcade',
  addonIds: [],
};

export function formReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_INFO:
      return { ...state, info: { ...state.info, [action.field]: action.value } };

    case ACTIONS.SET_BILLING:
      return { ...state, billing: action.billing };

    case ACTIONS.SET_PLAN:
      return { ...state, planId: action.planId };

    case ACTIONS.TOGGLE_ADDON: {
      const isSelected = state.addonIds.includes(action.addonId);
      return {
        ...state,
        addonIds: isSelected
          ? state.addonIds.filter((id) => id !== action.addonId)
          : [...state.addonIds, action.addonId],
      };
    }

    case ACTIONS.GO_TO_STEP:
      return { ...state, step: action.step };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
