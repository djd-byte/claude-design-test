<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { products, categories } from '@/data/products';
import { useAuthStore } from '@/stores/auth';
import type { Category } from '@/types';
import NIcon from '@/components/NIcon.vue';
import ProductCard from '@/components/ProductCard.vue';

const router = useRouter();
const { t, locale } = useI18n();
const auth = useAuthStore();

const cat = ref<Category>('all');
const filtered = computed(() =>
  cat.value === 'all' ? products : products.filter((p) => p.category === cat.value)
);

const userAvatar = computed(() => auth.user?.avatar ?? '/images/driver-profile.png');
const location = computed(() => auth.defaultAddress?.address?.split(',').slice(-2).join(',').trim() ?? 'Bilzen, Tanjungbalai');
</script>

<template>
  <div class="home">
    <header class="hero">
      <div class="status">
        <span>9:41</span>
        <span class="sig">●●● 📶 🔋</span>
      </div>
      <div class="row">
        <div>
          <div class="loc-label">{{ t('home.location') }}</div>
          <div class="loc">
            {{ location }} <NIcon name="arrow-down" :size="14" color="white" />
          </div>
        </div>
        <div class="avatar" :style="{ backgroundImage: `url(${userAvatar})` }" @click="router.push('/profile')" />
      </div>
      <div class="searchrow" @click="router.push('/search')">
        <div class="field">
          <NIcon name="search" :size="18" color="muted" />
          <span>{{ t('home.search') }}</span>
        </div>
        <button class="filter" aria-label="filter">
          <NIcon name="filter" :size="22" color="white" />
        </button>
      </div>
    </header>

    <section class="promo">
      <div class="promo-img">
        <span class="tag">{{ t('home.promoTag') }}</span>
        <div class="pcap" v-html="t('home.promoTitle').replace(/\n/g, '<br/>')" />
      </div>
    </section>

    <nav class="cats scroll-x">
      <button
        v-for="c in categories"
        :key="c.id"
        :class="['chip', { active: cat === c.id }]"
        @click="cat = c.id"
      >
        {{ locale === 'uk' ? c.uk : c.en }}
      </button>
    </nav>

    <section class="grid">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
    </section>
  </div>
</template>

<style scoped>
.home {
  overflow-y: auto;
  padding-bottom: 24px;
  flex: 1;
}
.hero {
  background: var(--color-header-grad);
  padding: calc(16px + var(--safe-top)) 24px 80px;
  color: #fff;
}
.status {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  opacity: 0.9;
}
.sig {
  font-size: 11px;
  letter-spacing: 2px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
}
.loc-label {
  font-family: var(--font-ui);
  font-size: 12px;
  color: #b7b7b7;
}
.loc {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: #d8d8d8;
  display: flex;
  gap: 4px;
  align-items: center;
  margin-top: 6px;
}
.avatar {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background-size: cover;
  background-position: center;
  cursor: pointer;
}
.searchrow {
  display: flex;
  gap: 16px;
  margin-top: 24px;
  cursor: pointer;
}
.field {
  flex: 1;
  background: #2a2a2a;
  border-radius: var(--r-md);
  padding: 16px;
  display: flex;
  gap: 8px;
  align-items: center;
  color: #a2a2a2;
  font-size: 14px;
  font-family: var(--font-ui);
}
.filter {
  width: 52px;
  height: 52px;
  border: none;
  border-radius: var(--r-md);
  background: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.promo {
  padding: 0 24px;
  margin-top: -60px;
  position: relative;
  z-index: 2;
}
.promo-img {
  height: 140px;
  border-radius: var(--r-lg);
  background: url('/images/promo-banner.png') center/cover, var(--color-bg-surface-2);
  position: relative;
  overflow: hidden;
}
.tag {
  position: absolute;
  left: 16px;
  top: 16px;
  background: var(--color-promo);
  color: #fff;
  border-radius: var(--r-sm);
  padding: 4px 6px;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 14px;
}
.pcap {
  position: absolute;
  left: 16px;
  bottom: 16px;
  color: #fff;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 22px;
  line-height: 1.2;
  background: rgba(17, 17, 17, 0.5);
  padding: 6px 10px;
  border-radius: var(--r-xs);
}
.cats {
  display: flex;
  gap: 12px;
  padding: 24px 24px 12px;
}
.cats .chip {
  padding: 6px 10px;
  border-radius: var(--r-xs);
  background: transparent;
  color: var(--color-ink-1);
  border: none;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  white-space: nowrap;
}
.cats .chip.active {
  background: var(--color-accent);
  color: #fff;
}
.grid {
  padding: 0 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
</style>
