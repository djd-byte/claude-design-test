import type { Address, User } from '@/types';

export const defaultUser: User = {
  id: 'u_01',
  name: 'Brooklyn Simmons',
  email: 'brooklyn@namcoffee.app',
  avatar: '/images/driver-profile.png',
  balance: 45.5,
  loyaltyStars: 12
};

export const defaultAddresses: Address[] = [
  {
    id: 'a_home',
    label: 'Home',
    address: 'Kpg. Sutoyo No. 620, Bilzen',
    note: 'Leave at the door',
    isDefault: true
  },
  {
    id: 'a_work',
    label: 'Office',
    address: 'Jl. Kpg Sutoyo, Tanjungbalai'
  }
];
