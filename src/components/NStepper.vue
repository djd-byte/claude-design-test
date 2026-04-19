<script setup lang="ts">
defineProps<{ modelValue: number; min?: number }>();
const emit = defineEmits<{ 'update:modelValue': [n: number] }>();

function dec(current: number, min: number) {
  emit('update:modelValue', Math.max(min, current - 1));
}
function inc(current: number) {
  emit('update:modelValue', current + 1);
}
</script>

<template>
  <div class="stepper">
    <button class="bn" @click="dec(modelValue, min ?? 1)" aria-label="decrement">−</button>
    <span class="q">{{ modelValue }}</span>
    <button class="bn" @click="inc(modelValue)" aria-label="increment">+</button>
  </div>
</template>

<style scoped>
.stepper {
  display: inline-flex;
  align-items: center;
  gap: 18px;
}
.bn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--color-border-input);
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  font-size: 14px;
  line-height: 1;
  padding: 0;
}
.q {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  min-width: 18px;
  text-align: center;
}
</style>
