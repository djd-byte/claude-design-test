<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useOrdersStore } from '@/stores/orders';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';

const router = useRouter();
const { t, locale } = useI18n();
const orders = useOrdersStore();
</script>

<template>
  <div class="v">
    <NTopBar :title="t('orders.title')" />
    <div class="body">
      <div v-if="orders.orders.length === 0" class="empty">
        <div class="ti">{{ t('orders.empty') }}</div>
        <p>{{ t('orders.emptySub') }}</p>
      </div>
      <div v-else class="list">
        <article
          v-for="o in orders.orders"
          :key="o.id"
          class="card"
          @click="router.push(`/delivery/${o.id}`)"
        >
          <div class="row1">
            <div class="oid">#{{ o.id.slice(-5).toUpperCase() }}</div>
            <div :class="['status', o.status]">{{ t(`orders.status.${o.status}`) }}</div>
          </div>
          <div class="items">
            <span v-for="ln in o.items" :key="ln.id">
              {{ ln.qty }}× {{ locale === 'uk' ? ln.nameUk : ln.name }}
            </span>
          </div>
          <div class="row2">
            <span class="date">{{ new Date(o.createdAt).toLocaleString() }}</span>
            <span class="total">$ {{ o.total.toFixed(2) }}</span>
            <NIcon name="arrow-right" :size="16" color="muted" />
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.v { flex: 1; display: flex; flex-direction: column; padding-top: var(--safe-top); overflow: hidden; }
.body { flex: 1; overflow-y: auto; padding: 8px 24px 24px; }
.empty { text-align: center; padding: 72px 16px; }
.ti { font-family: var(--font-ui); font-weight: 600; font-size: 18px; color: var(--color-ink-1); }
.empty p { color: var(--color-ink-muted); margin: 8px 0 0; }
.list { display: flex; flex-direction: column; gap: 12px; }
.card {
  padding: 14px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
  cursor: pointer;
}
.row1 { display: flex; justify-content: space-between; align-items: center; }
.oid { font-family: var(--font-ui); font-weight: 700; font-size: 14px; color: var(--color-ink-1); }
.status {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--color-bg-surface-2);
  color: var(--color-ink-1);
}
.status.delivered { background: #DFF3E4; color: #2A7A3E; }
.status.onTheWay { background: #FFF1DB; color: #8B5A1B; }
.status.preparing, .status.prepared { background: var(--nam-05-paper); color: var(--color-accent); }
html[data-theme='dark'] .status.delivered { background: rgba(42,122,62,0.2); color: #7CD48B; }
html[data-theme='dark'] .status.onTheWay { background: rgba(139,90,27,0.2); color: #E1B178; }
.items {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.row2 {
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 8px;
  align-items: center;
}
.date { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink-muted); }
.total { font-family: var(--font-ui); font-weight: 600; color: var(--color-ink-1); }
</style>
