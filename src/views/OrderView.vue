<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useOrdersStore } from '@/stores/orders';
import NTopBar from '@/components/NTopBar.vue';
import NButton from '@/components/NButton.vue';
import NIcon from '@/components/NIcon.vue';

const props = defineProps<{ id: string }>();
const router = useRouter();
const { t, locale } = useI18n();
const orders = useOrdersStore();

const order = computed(() => orders.getById(props.id));
</script>

<template>
  <div class="v" v-if="order">
    <NTopBar :title="t('order.title')" />
    <div class="body">
      <div class="check">
        <div class="ring"><NIcon name="check" :size="28" color="white" /></div>
        <h1>{{ t('order.placed') }}</h1>
        <p>{{ t('order.eta') }} · 10–15 min</p>
      </div>

      <section>
        <div class="h">{{ t('order.summary') }}</div>
        <div v-for="ln in order.items" :key="ln.id" class="item">
          <div class="thumb" :style="{ backgroundImage: `url(${ln.img})` }" />
          <div class="info">
            <div class="n">{{ locale === 'uk' ? ln.nameUk : ln.name }}</div>
            <div class="s">x{{ ln.qty }} · {{ ln.size }}</div>
          </div>
          <div class="p">$ {{ ln.unitPrice.toFixed(2) }}</div>
        </div>
      </section>

      <section class="bill">
        <div class="line"><span>{{ t('cart.subtotal') }}</span><span>$ {{ order.subtotal.toFixed(2) }}</span></div>
        <div class="line"><span>{{ t('cart.delivery') }}</span><span>$ {{ order.deliveryFee.toFixed(2) }}</span></div>
        <div class="line tot"><span>{{ t('cart.total') }}</span><span>$ {{ order.total.toFixed(2) }}</span></div>
      </section>
    </div>
    <div class="bottom">
      <NButton full @click="router.push(`/delivery/${order.id}`)">
        {{ t('order.track') }}
      </NButton>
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
.body { flex: 1; overflow-y: auto; padding: 8px 24px 16px; }
.check { text-align: center; padding: 24px 16px; }
.ring {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.check h1 {
  font-family: var(--font-ui);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-ink-1);
  margin: 16px 0 4px;
}
.check p { color: var(--color-ink-muted); font-family: var(--font-ui); margin: 0; }
section { margin-top: 16px; }
.h { font-family: var(--font-ui); font-weight: 600; font-size: 16px; color: var(--color-ink-1); margin-bottom: 12px; }
.item {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-divider-2);
}
.thumb { width: 48px; height: 48px; border-radius: var(--r-sm); background-size: cover; background-position: center; }
.n { font-family: var(--font-ui); font-weight: 600; font-size: 14px; color: var(--color-ink-1); }
.s { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink-muted); }
.p { font-family: var(--font-ui); font-weight: 600; color: var(--color-ink-1); }
.bill { padding-top: 16px; border-top: 1px dashed var(--color-divider-2); display: flex; flex-direction: column; gap: 8px; }
.line { display: flex; justify-content: space-between; font-family: var(--font-ui); font-size: 14px; color: var(--color-ink-muted); }
.line.tot { font-weight: 600; font-size: 16px; color: var(--color-ink-1); }
.bottom { padding: 16px 24px calc(24px + var(--safe-bottom)); border-top: 1px solid var(--color-divider); background: var(--color-bg-surface); }
</style>
