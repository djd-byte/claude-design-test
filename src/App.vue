<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppShell from './components/AppShell.vue';
import { useUiStore } from './stores/ui';

const route = useRoute();
const ui = useUiStore();

// first-run → onboarding
if (ui.showOnboarding && route.path !== '/onboarding') {
  // lazy-push on next tick via meta; done via router guard-lite
}

const isFullScreen = computed(() => route.meta.layout === 'full');
</script>

<template>
  <template v-if="isFullScreen">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </template>
  <AppShell v-else />
</template>
