<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { useFavoritesStore } from '@/stores/favorites';
import NIcon from './NIcon.vue';

const route = useRoute();
const router = useRouter();
const cart = useCartStore();
const favs = useFavoritesStore();

const tabs = [
  { path: '/home', icon: 'home' },
  { path: '/favorites', icon: 'heart' },
  { path: '/cart', icon: 'bag' },
  { path: '/profile', icon: 'notification' }
] as const;

function isActive(path: string) {
  return route.path === path || route.path.startsWith(path + '/');
}
</script>

<template>
  <nav class="tabbar" aria-label="Primary">
    <button
      v-for="t in tabs"
      :key="t.path"
      :class="['tab', { on: isActive(t.path) }]"
      @click="router.push(t.path)"
    >
      <NIcon :name="t.icon" :size="24" :color="isActive(t.path) ? 'brand' : 'muted'" />
      <span v-if="t.path === '/cart' && cart.count > 0" class="badge">{{ cart.count }}</span>
      <span v-if="t.path === '/favorites' && favs.count > 0" class="badge">{{ favs.count }}</span>
      <span v-if="isActive(t.path)" class="dot" />
    </button>
  </nav>
</template>

<style scoped>
.tabbar {
  border-top: 1px solid var(--color-divider);
  background: var(--color-bg-surface);
  padding: 10px 24px calc(14px + var(--safe-bottom));
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.tab {
  position: relative;
  background: transparent;
  border: none;
  padding: 6px 12px;
}
.dot {
  position: absolute;
  left: 50%;
  bottom: -4px;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--color-accent);
}
.badge {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-ui);
}
</style>
