<script setup lang="ts">
defineProps<{
  options: string[];
  modelValue: string;
}>();
defineEmits<{ 'update:modelValue': [v: string] }>();
</script>

<template>
  <div class="seg">
    <button
      v-for="o in options"
      :key="o"
      :class="['seg-btn', { on: modelValue === o }]"
      @click="$emit('update:modelValue', o)"
    >
      {{ o }}
    </button>
  </div>
</template>

<style scoped>
.seg {
  background: var(--color-bg-surface-2);
  border-radius: var(--r-md);
  padding: 4px;
  display: flex;
  width: 100%;
  max-width: 326px;
  margin: 0 auto;
}
.seg-btn {
  flex: 1;
  padding: 8px 16px;
  border-radius: var(--r-sm);
  border: none;
  background: transparent;
  color: var(--color-ink-1);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  transition: background 140ms ease, color 140ms ease;
}
.seg-btn.on {
  background: var(--color-accent);
  color: var(--color-accent-ink);
}
</style>
