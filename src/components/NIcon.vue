<script setup lang="ts">
defineProps<{
  name: string;
  size?: number | string;
  color?: 'ink' | 'muted' | 'white' | 'brand' | 'star' | 'inherit';
}>();
</script>

<template>
  <img
    :src="`/icons/${name}.svg`"
    :width="size ?? 24"
    :height="size ?? 24"
    :class="['nc-icon', color ?? 'ink']"
    :alt="name"
    draggable="false"
  />
</template>

<style scoped>
.nc-icon {
  display: inline-block;
  flex-shrink: 0;
  vertical-align: middle;
}
.ink {
  filter: none;
}
html[data-theme='dark'] .ink {
  filter: invert(0.9);
}
.muted {
  filter: invert(75%);
}
.white {
  filter: invert(1) brightness(2);
}
.brand {
  filter: invert(55%) sepia(28%) saturate(900%) hue-rotate(340deg) brightness(90%);
}
.star {
  filter: invert(82%) sepia(62%) saturate(696%) hue-rotate(359deg) brightness(102%);
}
.inherit {
  filter: none;
}
</style>
