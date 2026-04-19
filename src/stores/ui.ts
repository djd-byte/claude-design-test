import { defineStore } from 'pinia';
import { ref, computed, watchEffect } from 'vue';
import type { Theme } from '@/types';

export const useUiStore = defineStore(
  'ui',
  () => {
    const theme = ref<Theme>('light');
    const showOnboarding = ref(true);

    const applyTheme = () => {
      document.documentElement.dataset.theme = theme.value;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme.value === 'dark' ? '#0f0f10' : '#c67c4e');
    };
    watchEffect(applyTheme);

    function toggleTheme() {
      theme.value = theme.value === 'light' ? 'dark' : 'light';
    }
    function setTheme(t: Theme) {
      theme.value = t;
    }
    function completeOnboarding() {
      showOnboarding.value = false;
    }
    function resetOnboarding() {
      showOnboarding.value = true;
    }

    return { theme, showOnboarding, toggleTheme, setTheme, completeOnboarding, resetOnboarding };
  },
  { persist: { key: 'nam.ui' } }
);
