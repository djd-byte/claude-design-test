<script setup lang="ts">
defineProps<{ active?: boolean }>();
defineEmits<{ click: [] }>();
</script>

<template>
  <button :class="['chip', { active }]" @click="$emit('click')">
    <slot />
  </button>
</template>

<style scoped>
.chip {
  padding: 6px 10px;
  border-radius: var(--r-xs);
  background: transparent;
  color: var(--color-ink-1);
  border: none;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, color 120ms ease;
}
.chip.active {
  background: var(--color-accent);
  color: var(--color-accent-ink);
}
</style>
