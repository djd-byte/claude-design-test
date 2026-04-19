<script setup lang="ts">
import { useRouter } from 'vue-router';
import NIcon from './NIcon.vue';

defineProps<{
  title?: string;
  dark?: boolean;
  hideBack?: boolean;
}>();

const router = useRouter();
function goBack() {
  if (window.history.length > 1) router.back();
  else router.push('/home');
}
</script>

<template>
  <div :class="['topbar', { dark }]">
    <button v-if="!hideBack" class="icon-btn" @click="goBack" aria-label="back">
      <NIcon name="arrow-left" :size="18" :color="dark ? 'white' : 'ink'" />
    </button>
    <span v-else class="spacer" />
    <div class="title">{{ title }}</div>
    <div class="slot-right">
      <slot name="right" />
    </div>
  </div>
</template>

<style scoped>
.topbar {
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: transparent;
}
.icon-btn,
.spacer {
  width: 40px;
  height: 40px;
  border-radius: var(--r-md);
  border: 1px solid var(--color-border-input);
  background: var(--color-bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.topbar.dark .icon-btn {
  border-color: #2a2a2a;
  background: #1f1f1f;
}
.spacer {
  border-color: transparent;
  background: transparent;
}
.title {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
}
.topbar.dark .title {
  color: #fff;
}
.slot-right {
  min-width: 40px;
  display: flex;
  justify-content: flex-end;
}
</style>
