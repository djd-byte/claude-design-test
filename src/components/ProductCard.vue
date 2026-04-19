<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useFavoritesStore } from '@/stores/favorites';
import { useCartStore } from '@/stores/cart';
import type { Product } from '@/types';
import NIcon from './NIcon.vue';

const props = defineProps<{ product: Product }>();
const router = useRouter();
const { locale } = useI18n();
const favs = useFavoritesStore();
const cart = useCartStore();

const name = computed(() => (locale.value === 'uk' ? props.product.nameUk : props.product.name));
const desc = computed(() =>
  locale.value === 'uk' ? props.product.shortDescUk : props.product.shortDesc
);
const isFav = computed(() => favs.has(props.product.id));

function open() {
  router.push(`/product/${props.product.id}`);
}
function add(e: Event) {
  e.stopPropagation();
  cart.add(props.product.id, 'M', 1);
}
function toggleFav(e: Event) {
  e.stopPropagation();
  favs.toggle(props.product.id);
}
</script>

<template>
  <article class="card" @click="open">
    <div class="imgwrap" :style="{ backgroundImage: `url(${product.img})` }">
      <span class="rating">
        <NIcon name="star" :size="10" color="star" /> {{ product.rating }}
      </span>
      <button class="fav" @click="toggleFav" :aria-pressed="isFav">
        <NIcon name="heart" :size="16" :color="isFav ? 'brand' : 'white'" />
      </button>
    </div>
    <h3 class="name">{{ name }}</h3>
    <p class="desc">{{ desc }}</p>
    <div class="foot">
      <span class="price">$ {{ product.price.toFixed(2) }}</span>
      <button class="plus" @click="add" aria-label="add">
        <NIcon name="plus" :size="16" color="white" />
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--color-bg-surface);
  border-radius: var(--r-lg);
  padding: 8px 8px 12px;
  cursor: pointer;
  transition: transform 120ms ease;
}
.card:active {
  transform: scale(0.98);
}
.imgwrap {
  position: relative;
  width: 100%;
  aspect-ratio: 156 / 128;
  border-radius: var(--r-md);
  background-size: cover;
  background-position: center;
}
.rating {
  position: absolute;
  right: 0;
  top: 0;
  padding: 5px 8px;
  background: rgba(17, 17, 17, 0.4);
  color: #fff;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 9px;
  border-radius: 0 var(--r-md) 0 var(--r-lg);
  display: inline-flex;
  gap: 3px;
  align-items: center;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
.fav {
  position: absolute;
  left: 6px;
  top: 6px;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(17, 17, 17, 0.35);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}
.name {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
  margin: 8px 0 0;
}
.desc {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
  margin: 3px 0 0;
}
.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}
.price {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 18px;
  color: var(--color-ink-1);
}
.plus {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--r-sm);
  background: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
