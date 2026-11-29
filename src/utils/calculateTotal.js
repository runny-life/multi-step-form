import { ADDONS, PLANS } from '@/data/pricing.js';

export function getSelectedPlan(planId) {
  return PLANS.find((plan) => plan.id === planId);
}

export function getSelectedAddons(addonIds) {
  return ADDONS.filter((addon) => addonIds.includes(addon.id));
}

export function calculateTotal({ planId, addonIds, billing }) {
  const plan = getSelectedPlan(planId);
  const addonsTotal = getSelectedAddons(addonIds).reduce(
    (sum, addon) => sum + addon.price[billing],
    0,
  );
  return plan.price[billing] + addonsTotal;
}
