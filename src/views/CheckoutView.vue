<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useOrdersStore } from '@/stores/orders';
import type { DeliveryMethod, PaymentMethod, OrderLine } from '@/types';
import NTopBar from '@/components/NTopBar.vue';
import NSegmented from '@/components/NSegmented.vue';
import NButton from '@/components/NButton.vue';
import NIcon from '@/components/NIcon.vue';

const router = useRouter();
const { t } = useI18n();
const cart = useCartStore();
const auth = useAuthStore();
const orders = useOrdersStore();

const delivery = ref<DeliveryMethod>('delivery');
const options = computed(() => [t('checkout.delivery'), t('checkout.pickup'), t('checkout.dineIn')]);
const segmentValue = computed({
  get() {
    return delivery.value === 'delivery' ? options.value[0] : delivery.value === 'pickup' ? options.value[1] : options.value[2];
  },
  set(v: string) {
    if (v === options.value[0]) delivery.value = 'delivery';
    else if (v === options.value[1]) delivery.value = 'pickup';
    else delivery.value = 'dineIn';
  }
});

const pay = ref<PaymentMethod>('wallet');
const pays: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: 'wallet', label: 'NamPay Wallet', icon: 'wallet' },
  { id: 'card', label: 'Credit / Debit Card', icon: 'card' },
  { id: 'cash', label: 'Cash on Delivery', icon: 'cash' }
];

function placeOrder() {
  const items: OrderLine[] = cart.lines.map((ln) => ({
    id: ln.item.id,
    productId: ln.item.productId,
    name: ln.product.name,
    nameUk: ln.product.nameUk,
    img: ln.product.img,
    size: ln.item.size,
    qty: ln.item.qty,
    unitPrice: ln.unitPrice
  }));
  const order = orders.placeOrder({
    items,
    address: auth.defaultAddress,
    paymentMethod: pay.value,
    deliveryMethod: delivery.value,
    total: cart.total,
    subtotal: cart.subtotal,
    deliveryFee: cart.deliveryFee,
    discount: 0,
    eta: Date.now() + 15 * 60 * 1000
  });
  cart.clear();
  router.replace(`/order/${order.id}`);
}
</script>

<template>
  <div class="v">
    <NTopBar :title="t('checkout.title')" />
    <div class="body">
      <NSegmented v-model="segmentValue" :options="options" />

      <section class="addr">
        <div class="h">{{ t('checkout.deliveryAddress') }}</div>
        <div class="row">
          <NIcon name="location" :size="20" color="brand" />
          <div>
            <div class="a-t">{{ auth.defaultAddress?.label }}</div>
            <div class="a-s">{{ auth.defaultAddress?.address }}</div>
          </div>
          <button class="lnk">{{ t('cart.edit') }}</button>
        </div>
      </section>

      <section class="pay">
        <div class="h">{{ t('checkout.paymentMethod') }}</div>
        <button v-for="p in pays" :key="p.id" :class="['opt', { on: pay === p.id }]" @click="pay = p.id">
          <NIcon :name="p.icon" :size="20" color="brand" />
          <span>{{ p.label }}</span>
          <span class="radio"><span v-if="pay === p.id" /></span>
        </button>
      </section>

      <section class="sum">
        <div class="line"><span>{{ t('cart.subtotal') }}</span><span>$ {{ cart.subtotal.toFixed(2) }}</span></div>
        <div class="line"><span>{{ t('cart.delivery') }}</span><span>$ {{ cart.deliveryFee.toFixed(2) }}</span></div>
        <div class="line tot"><span>{{ t('cart.total') }}</span><span>$ {{ cart.total.toFixed(2) }}</span></div>
      </section>
    </div>

    <div class="bottom">
      <NButton full @click="placeOrder" :disabled="cart.lines.length === 0">
        {{ t('checkout.placeOrder') }} · $ {{ cart.total.toFixed(2) }}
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
.body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 24px 16px;
}
section { margin-top: 24px; }
.h {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
  margin-bottom: 12px;
}
.addr .row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
}
.a-t { font-family: var(--font-ui); font-weight: 600; font-size: 14px; color: var(--color-ink-1); }
.a-s { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink-muted); }
.lnk { border: none; background: transparent; color: var(--color-accent); font-weight: 600; font-size: 13px; }
.opt {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
  background: var(--color-bg-surface);
  color: var(--color-ink-1);
  font-family: var(--font-ui);
  font-size: 14px;
  margin-bottom: 8px;
}
.opt.on {
  border-color: var(--color-accent);
  background: var(--nam-05-paper);
}
html[data-theme='dark'] .opt.on { background: rgba(198, 124, 78, 0.12); }
.radio {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--color-ink-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.opt.on .radio { border-color: var(--color-accent); }
.opt.on .radio span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-accent);
}
.sum {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px dashed var(--color-divider-2);
}
.line {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink-muted);
}
.line.tot { font-size: 16px; font-weight: 600; color: var(--color-ink-1); }
.bottom {
  padding: 16px 24px calc(24px + var(--safe-bottom));
  border-top: 1px solid var(--color-divider);
  background: var(--color-bg-surface);
}
</style>
