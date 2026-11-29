import { BILLING } from '@/data/pricing.js';

export function formatPrice(amount, billing) {
  const suffix = billing === BILLING.MONTHLY ? 'mo' : 'yr';
  return `$${amount}/${suffix}`;
}
