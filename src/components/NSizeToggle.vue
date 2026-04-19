<script setup lang="ts">
defineProps<{
  options: string[];
  modelValue: string;
}>();
defineEmits<{ 'update:modelValue': [v: string] }>();
</script>

<template>
  <div class="sizes">
    <button
      v-for="o in options"
      :key="o"
      :class="['size', { on: modelValue === o }]"
      @click="$emit('update:modelValue', o)"
    >
      {{ o }}
    </button>
  </div>
</template>

<style scoped>
.sizes {
  display: flex;
  gap: 16px;
}
.size {
  flex: 1;
  padding: 12px 0;
  border-radius: var(--r-md);
  border: 1px solid var(--color-border-input);
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  font-family: var(--font-ui);
  font-size: 14px;
  transition: all 140ms ease;
}
.size.on {
  border-color: var(--color-accent);
  background: var(--nam-05-paper);
  color: var(--color-accent);
  font-weight: 600;
}
html[data-theme='dark'] .size.on {
  background: rgba(198, 124, 78, 0.15);
}
</style>
