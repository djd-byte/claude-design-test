<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'ghost' | 'dark';
  full?: boolean;
  disabled?: boolean;
}>();
</script>

<template>
  <button
    :disabled="disabled"
    :class="['btn', variant ?? 'primary', { full }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  border: none;
  border-radius: var(--r-lg);
  padding: 16px 20px;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  line-height: 1.5;
  transition:
    background-color 120ms ease,
    transform 120ms ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
}
.btn.full {
  width: 100%;
}
.btn.primary {
  background: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-chip);
}
.btn.primary:not(:disabled):active {
  background: var(--color-accent-pressed);
  transform: translateY(1px);
}
.btn.ghost {
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  border: 1px solid var(--color-ink-muted);
  padding: 6px 12px;
  border-radius: var(--r-lg);
  font-size: 12px;
  font-weight: 400;
  box-shadow: none;
}
.btn.dark {
  background: #1f1f1f;
  color: #fff;
}
</style>
