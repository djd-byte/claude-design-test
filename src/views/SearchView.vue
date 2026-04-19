<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { products, categories } from '@/data/products';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';
import ProductCard from '@/components/ProductCard.vue';

const router = useRouter();
const { t, locale } = useI18n();
const q = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
onMounted(() => inputRef.value?.focus());

const recent = ['Mocha', 'Latte', 'Iced'];
const results = computed(() => {
  const qq = q.value.trim().toLowerCase();
  if (!qq) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(qq) ||
      p.nameUk.toLowerCase().includes(qq) ||
      p.category.includes(qq)
  );
});
</script>

<template>
  <div class="search">
    <NTopBar :title="t('search.title')" />
    <div class="field">
      <NIcon name="search" :size="18" color="muted" />
      <input
        ref="inputRef"
        v-model="q"
        :placeholder="t('search.placeholder')"
      />
    </div>

    <template v-if="!q">
      <div class="sect-label">{{ t('search.recent') }}</div>
      <div class="recent">
        <button v-for="r in recent" :key="r" class="chip" @click="q = r">{{ r }}</button>
      </div>
      <div class="sect-label">Categories</div>
      <div class="cat-grid">
        <button v-for="c in categories.filter((x) => x.id !== 'all')" :key="c.id" class="catcard" @click="router.push(`/category/${c.id}`)">
          <NIcon name="bean" :size="18" color="brand" />
          <span>{{ locale === 'uk' ? c.uk : c.en }}</span>
        </button>
      </div>
    </template>

    <template v-else>
      <div class="grid">
        <ProductCard v-for="p in results" :key="p.id" :product="p" />
      </div>
      <div v-if="results.length === 0" class="empty">
        <div class="e-title">{{ t('search.noResults') }}</div>
        <div class="e-sub">{{ t('search.noResultsSub') }}</div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.search {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: var(--safe-top);
  overflow-y: auto;
}
.field {
  margin: 0 24px 16px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-input);
  border-radius: var(--r-md);
  padding: 14px 16px;
  display: flex;
  gap: 8px;
  align-items: center;
}
.field input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-family: var(--font-ui);
  font-size: 14px;
}
.sect-label {
  padding: 8px 24px 12px;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-3);
}
.recent {
  display: flex;
  gap: 8px;
  padding: 0 24px 16px;
  flex-wrap: wrap;
}
.chip {
  padding: 8px 14px;
  border: 1px solid var(--color-border-input);
  border-radius: 999px;
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  font-family: var(--font-ui);
  font-size: 13px;
}
.cat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 24px 24px;
}
.catcard {
  padding: 14px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-border-input);
  border-radius: var(--r-md);
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink-1);
  display: flex;
  align-items: center;
  gap: 8px;
}
.grid {
  padding: 0 24px 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
.empty {
  text-align: center;
  padding: 48px 24px;
}
.e-title {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
}
.e-sub {
  margin-top: 6px;
  color: var(--color-ink-muted);
  font-size: 13px;
}
</style>
