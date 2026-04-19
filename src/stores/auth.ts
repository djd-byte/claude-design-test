import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Address, User } from '@/types';
import { defaultUser, defaultAddresses } from '@/data/user';

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref<User | null>(null);
    const addresses = ref<Address[]>([...defaultAddresses]);

    const isLoggedIn = computed(() => !!user.value);
    const defaultAddress = computed(() => addresses.value.find((a) => a.isDefault) ?? addresses.value[0]);

    function signIn(email: string) {
      user.value = { ...defaultUser, email };
    }
    function signInAsGuest() {
      user.value = { ...defaultUser, name: 'Guest', email: 'guest@namcoffee.app' };
    }
    function signOut() {
      user.value = null;
    }
    function updateProfile(patch: Partial<User>) {
      if (user.value) user.value = { ...user.value, ...patch };
    }
    function addAddress(a: Omit<Address, 'id'>) {
      addresses.value.push({ ...a, id: 'a_' + Math.random().toString(36).slice(2, 8) });
    }
    function setDefaultAddress(id: string) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: a.id === id }));
    }
    function removeAddress(id: string) {
      addresses.value = addresses.value.filter((a) => a.id !== id);
    }

    return {
      user, addresses, isLoggedIn, defaultAddress,
      signIn, signInAsGuest, signOut, updateProfile,
      addAddress, setDefaultAddress, removeAddress
    };
  },
  { persist: { key: 'nam.auth' } }
);
