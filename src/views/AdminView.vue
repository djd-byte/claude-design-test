<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { products } from '@/data/products';
import { useOrdersStore } from '@/stores/orders';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';

const { t } = useI18n();
const orders = useOrdersStore();
const tab = ref<'overview' | 'orders' | 'menu'>('overview');

const totalRevenue = computed(() => orders.orders.reduce((s, o) => s + o.total, 0));
const avgOrder = computed(() =>
  orders.orders.length > 0 ? totalRevenue.value / orders.orders.length : 0
);
const active = computed(() => orders.orders.filter((o) => o.status !== 'delivered').length);
</script>

<template>
  <div class="v">
    <NTopBar :title="t('admin.title')" />
    <div class="tabs">
      <button :class="{ on: tab === 'overview' }" @click="tab = 'overview'">{{ t('admin.overview') }}</button>
      <button :class="{ on: tab === 'orders' }" @click="tab = 'orders'">{{ t('admin.orders') }}</button>
      <button :class="{ on: tab === 'menu' }" @click="tab = 'menu'">{{ t('admin.menu') }}</button>
    </div>

    <div class="body">
      <template v-if="tab === 'overview'">
        <div class="kpi-grid">
          <div class="kpi">
            <div class="k-label">{{ t('admin.totalRevenue') }}</div>
            <div class="k-val">$ {{ totalRevenue.toFixed(2) }}</div>
          </div>
          <div class="kpi">
            <div class="k-label">{{ t('admin.ordersCount') }}</div>
            <div class="k-val">{{ orders.orders.length }}</div>
          </div>
          <div class="kpi">
            <div class="k-label">{{ t('admin.avgOrder') }}</div>
            <div class="k-val">$ {{ avgOrder.toFixed(2) }}</div>
          </div>
          <div class="kpi">
            <div class="k-label">{{ t('admin.activeOrders') }}</div>
            <div class="k-val">{{ active }}</div>
          </div>
        </div>
        <div class="chart">
          <div class="chart-head">{{ t('admin.salesByCategory') }}</div>
          <div class="bars">
            <div v-for="(b, i) in [72, 48, 58, 38]" :key="i" class="bar" :style="{ height: b + '%' }" />
          </div>
          <div class="xaxis">
            <span>Coffee</span><span>Tea</span><span>Juice</span><span>Shake</span>
          </div>
        </div>
      </template>

      <template v-else-if="tab === 'orders'">
        <div v-if="orders.orders.length === 0" class="muted">{{ t('admin.noOrders') }}</div>
        <article v-for="o in orders.orders" :key="o.id" class="ord">
          <div class="row">
            <span class="oid">#{{ o.id.slice(-5).toUpperCase() }}</span>
            <select :value="o.status" @change="(e: any) => orders.updateStatus(o.id, e.target.value)">
              <option value="preparing">{{ t('orders.status.preparing') }}</option>
              <option value="prepared">{{ t('orders.status.prepared') }}</option>
              <option value="onTheWay">{{ t('orders.status.onTheWay') }}</option>
              <option value="delivered">{{ t('orders.status.delivered') }}</option>
            </select>
          </div>
          <div class="total">$ {{ o.total.toFixed(2) }} · {{ o.items.length }} items</div>
        </article>
      </template>

      <template v-else>
        <div class="menu-list">
          <article v-for="p in products" :key="p.id" class="mrow">
            <div class="thumb" :style="{ backgroundImage: `url(${p.img})` }" />
            <div>
              <div class="mn">{{ p.name }}</div>
              <div class="ms">{{ p.category }} · $ {{ p.price.toFixed(2) }}</div>
            </div>
            <div class="stock">
              <NIcon name="star" :size="12" color="star" /> {{ p.rating }}
            </div>
          </article>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.v { flex: 1; display: flex; flex-direction: column; padding-top: var(--safe-top); overflow: hidden; }
.tabs {
  display: flex;
  gap: 6px;
  padding: 4px 24px 12px;
  border-bottom: 1px solid var(--color-divider-2);
}
.tabs button {
  border: none;
  background: transparent;
  padding: 10px 14px;
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-muted);
  border-bottom: 2px solid transparent;
}
.tabs button.on {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}
.body { flex: 1; overflow-y: auto; padding: 16px 24px 24px; }
.kpi-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.kpi {
  padding: 16px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
}
.k-label {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.k-val {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 22px;
  color: var(--color-ink-1);
  margin-top: 4px;
}
.chart {
  margin-top: 16px;
  padding: 16px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
}
.chart-head {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-1);
  margin-bottom: 16px;
}
.bars {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  height: 140px;
}
.bar {
  flex: 1;
  background: linear-gradient(180deg, var(--color-accent), var(--color-accent-pressed));
  border-radius: 6px 6px 0 0;
  min-height: 10%;
}
.xaxis {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}
.xaxis span {
  flex: 1;
  text-align: center;
  font-family: var(--font-ui);
  font-size: 11px;
  color: var(--color-ink-muted);
}
.muted {
  text-align: center;
  padding: 48px 16px;
  color: var(--color-ink-muted);
  font-family: var(--font-ui);
}
.ord {
  padding: 12px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
  margin-bottom: 10px;
}
.row { display: flex; justify-content: space-between; align-items: center; }
.oid { font-family: var(--font-ui); font-weight: 700; font-size: 14px; color: var(--color-ink-1); }
.ord select {
  font-family: var(--font-ui);
  font-size: 12px;
  padding: 6px 8px;
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-sm);
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
}
.total { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-muted); margin-top: 6px; }
.menu-list { display: flex; flex-direction: column; gap: 10px; }
.mrow {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px;
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
}
.thumb { width: 48px; height: 48px; border-radius: var(--r-sm); background-size: cover; background-position: center; }
.mn { font-family: var(--font-ui); font-weight: 600; font-size: 14px; color: var(--color-ink-1); }
.ms { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink-muted); }
.stock {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
</style>
