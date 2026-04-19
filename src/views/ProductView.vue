<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { products, sizeMultiplier } from '@/data/products';
import { useCartStore } from '@/stores/cart';
import { useFavoritesStore } from '@/stores/favorites';
import type { Size } from '@/types';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';
import NSizeToggle from '@/components/NSizeToggle.vue';
import NButton from '@/components/NButton.vue';

const props = defineProps<{ id: string }>();
const router = useRouter();
const { t, locale } = useI18n();
const cart = useCartStore();
const favs = useFavoritesStore();

const product = computed(() => products.find((p) => p.id === props.id));
const size = ref<Size>('M');
const expanded = ref(false);

const name = computed(() => (locale.value === 'uk' ? product.value?.nameUk : product.value?.name) ?? '');
const desc = computed(() => (locale.value === 'uk' ? product.value?.descriptionUk : product.value?.description) ?? '');
const shortDesc = computed(() => (locale.value === 'uk' ? product.value?.shortDescUk : product.value?.shortDesc) ?? '');
const price = computed(() => {
  if (!product.value) return '0.00';
  return (product.value.price * sizeMultiplier[size.value]).toFixed(2);
});
const isFav = computed(() => (product.value ? favs.has(product.value.id) : false));
const truncated = computed(() => desc.value.length > 140 && !expanded.value);

function buyNow() {
  if (!product.value) return;
  cart.add(product.value.id, size.value, 1);
  router.push('/checkout');
}
function addToCart() {
  if (!product.value) return;
  cart.add(product.value.id, size.value, 1);
}
</script>

<template>
  <div class="v" v-if="product">
    <NTopBar :title="t('detail.title')">
      <template #right>
        <button class="heart" @click="favs.toggle(product.id)" :aria-pressed="isFav">
          <NIcon name="heart" :size="22" :color="isFav ? 'brand' : 'ink'" />
        </button>
      </template>
    </NTopBar>

    <div class="body">
      <div class="photo" :style="{ backgroundImage: `url(${product.img})` }" />
      <div class="head">
        <h1 class="name">{{ name }}</h1>
        <div class="short">{{ shortDesc }}</div>
        <div class="meta">
          <NIcon name="star" :size="20" color="star" />
          <span class="rating">{{ product.rating }}</span>
          <span class="count">({{ product.ratingCount }})</span>
          <span class="sp" />
          <span v-for="i in product.ingredients" :key="i" class="pill">
            <NIcon :name="i" :size="18" color="brand" />
          </span>
        </div>
      </div>
      <div class="sep" />
      <h2 class="h">{{ t('detail.description') }}</h2>
      <p class="desc">
        <template v-if="truncated">
          {{ desc.slice(0, 140) }}…
          <button class="more" @click="expanded = true">{{ t('detail.readMore') }}</button>
        </template>
        <template v-else>
          {{ desc }}
        </template>
      </p>
      <h2 class="h">{{ t('detail.size') }}</h2>
      <NSizeToggle v-model="size" :options="product.sizes" />
    </div>

    <div class="bottom">
      <div>
        <div class="p-label">{{ t('detail.price') }}</div>
        <div class="p-val">$ {{ price }}</div>
      </div>
      <div class="cta-row">
        <button class="secondary" @click="addToCart">+</button>
        <NButton full @click="buyNow">{{ t('detail.buyNow') }}</NButton>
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
  background: var(--color-bg-surface);
}
.heart {
  border: none;
  background: transparent;
}
.body {
  flex: 1;
  overflow-y: auto;
  padding: 0 24px 16px;
}
.photo {
  width: 100%;
  height: 202px;
  border-radius: var(--r-lg);
  background-size: cover;
  background-position: center;
}
.head {
  margin-top: 16px;
}
.name {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 20px;
  color: var(--color-ink-1);
  margin: 0;
}
.short {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
  margin-top: 4px;
}
.meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}
.rating {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
}
.count {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.sp {
  flex: 1;
}
.pill {
  width: 44px;
  height: 44px;
  border-radius: var(--r-md);
  background: var(--nam-05-paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
html[data-theme='dark'] .pill {
  background: rgba(198, 124, 78, 0.15);
}
.sep {
  height: 1px;
  background: var(--color-divider-2);
  margin: 16px 0;
}
.h {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
  margin: 16px 0 8px;
}
.desc {
  font-family: var(--font-ui);
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-ink-muted);
  margin: 0;
}
.more {
  border: none;
  background: transparent;
  color: var(--color-accent);
  font-weight: 600;
  font-size: 14px;
  padding: 0;
}
.bottom {
  padding: 16px 24px calc(24px + var(--safe-bottom));
  border-top-left-radius: var(--r-xl);
  border-top-right-radius: var(--r-xl);
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-sheet);
  display: flex;
  gap: 24px;
  align-items: center;
}
.p-label {
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink-muted);
}
.p-val {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 18px;
  color: var(--color-accent);
}
.cta-row {
  flex: 1;
  display: flex;
  gap: 10px;
}
.secondary {
  width: 52px;
  height: 52px;
  border-radius: var(--r-lg);
  border: 1px solid var(--color-border-input);
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  font-size: 22px;
  font-weight: 300;
}
</style>
