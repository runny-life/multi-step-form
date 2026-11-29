import { describe, expect, it } from 'vitest';
import { ACTIONS, formReducer, initialState } from './formReducer';

describe('formReducer', () => {
  it('updates a single info field and keeps the others', () => {
    const next = formReducer(initialState, {
      type: ACTIONS.SET_INFO,
      field: 'email',
      value: 'a@b.co',
    });
    expect(next.info).toEqual({ name: '', email: 'a@b.co', phone: '' });
  });

  it('adds an add-on when it is not selected', () => {
    const next = formReducer(initialState, { type: ACTIONS.TOGGLE_ADDON, addonId: 'online' });
    expect(next.addonIds).toEqual(['online']);
  });

  it('removes an add-on when it is already selected', () => {
    const state = { ...initialState, addonIds: ['online', 'storage'] };
    const next = formReducer(state, { type: ACTIONS.TOGGLE_ADDON, addonId: 'online' });
    expect(next.addonIds).toEqual(['storage']);
  });

  it('does not mutate the previous state', () => {
    formReducer(initialState, { type: ACTIONS.TOGGLE_ADDON, addonId: 'online' });
    expect(initialState.addonIds).toEqual([]);
  });

  it('throws on unknown action', () => {
    expect(() => formReducer(initialState, { type: 'NOPE' })).toThrow();
  });
});
