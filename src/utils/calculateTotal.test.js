import { describe, expect, it } from 'vitest';
import { calculateTotal } from './calculateTotal';

describe('calculateTotal', () => {
  it('returns plan price when no add-ons are selected', () => {
    expect(calculateTotal({ planId: 'arcade', addonIds: [], billing: 'monthly' })).toBe(9);
    expect(calculateTotal({ planId: 'arcade', addonIds: [], billing: 'yearly' })).toBe(90);
  });

  it('adds selected add-ons to the plan price', () => {
    const total = calculateTotal({
      planId: 'advanced',
      addonIds: ['online', 'storage'],
      billing: 'monthly',
    });
    expect(total).toBe(15); // 12 + 1 + 2
  });

  it('uses yearly prices for plan and add-ons', () => {
    const total = calculateTotal({
      planId: 'pro',
      addonIds: ['online', 'storage', 'profile'],
      billing: 'yearly',
    });
    expect(total).toBe(200); // 150 + 10 + 20 + 20
  });

  it('does not depend on the order of selected add-ons', () => {
    const a = calculateTotal({
      planId: 'arcade',
      addonIds: ['online', 'profile'],
      billing: 'monthly',
    });
    const b = calculateTotal({
      planId: 'arcade',
      addonIds: ['profile', 'online'],
      billing: 'monthly',
    });
    expect(a).toBe(b);
  });
});
