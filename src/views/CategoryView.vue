<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { products, categories } from '@/data/products';
import NTopBar from '@/components/NTopBar.vue';
import ProductCard from '@/components/ProductCard.vue';

const props = defineProps<{ id: string }>();
const { locale } = useI18n();

const cat = computed(() => categories.find((c) => c.id === props.id));
const list = computed(() => products.filter((p) => p.category === props.id));
const title = computed(() => (locale.value === 'uk' ? cat.value?.uk : cat.value?.en) ?? '');
</script>

<template>
  <div class="v">
    <NTopBar :title="title" />
    <div class="grid">
      <ProductCard v-for="p in list" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<style scoped>
.v {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: var(--safe-top);
  overflow-y: auto;
}
.grid {
  padding: 8px 24px 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
</style>
