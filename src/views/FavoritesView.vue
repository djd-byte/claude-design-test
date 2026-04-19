<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { products } from '@/data/products';
import { useFavoritesStore } from '@/stores/favorites';
import NTopBar from '@/components/NTopBar.vue';
import ProductCard from '@/components/ProductCard.vue';
import NButton from '@/components/NButton.vue';

const router = useRouter();
const { t } = useI18n();
const favs = useFavoritesStore();
const list = computed(() => products.filter((p) => favs.has(p.id)));
</script>

<template>
  <div class="v">
    <NTopBar :title="t('favorites.title')" />
    <div class="body">
      <div v-if="list.length === 0" class="empty">
        <div class="ti">{{ t('favorites.empty') }}</div>
        <p>{{ t('favorites.emptySub') }}</p>
        <NButton @click="router.push('/home')">{{ t('cart.browse') }}</NButton>
      </div>
      <div v-else class="grid">
        <ProductCard v-for="p in list" :key="p.id" :product="p" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.v {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: var(--safe-top);
  overflow: hidden;
}
.body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 24px 24px;
}
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.empty { text-align: center; padding: 72px 16px; }
.ti { font-family: var(--font-ui); font-weight: 600; font-size: 18px; color: var(--color-ink-1); }
.empty p { color: var(--color-ink-muted); margin: 8px 0 20px; }
</style>
