import arcadeIcon from '@/assets/images/icon-arcade.svg';
import advancedIcon from '@/assets/images/icon-advanced.svg';
import proIcon from '@/assets/images/icon-pro.svg';

export const BILLING = {
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
};

export const PLANS = [
  { id: 'arcade', name: 'Arcade', icon: arcadeIcon, price: { monthly: 9, yearly: 90 } },
  { id: 'advanced', name: 'Advanced', icon: advancedIcon, price: { monthly: 12, yearly: 120 } },
  { id: 'pro', name: 'Pro', icon: proIcon, price: { monthly: 15, yearly: 150 } },
];

export const ADDONS = [
  {
    id: 'online',
    name: 'Online service',
    description: 'Access to multiplayer games',
    pricing: { monthly: 1, yearly: 10 },
  },
  {
    id: 'storage',
    name: 'Larger storage',
    description: 'Extra 1TB of cloud save',
    pricing: { monthly: 2, yearly: 20 },
  },
  {
    id: 'profile',
    name: 'Customizable profile',
    description: 'Custom theme on your profile',
    pricing: { monthly: 2, yearly: 20 },
  },
];
