<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';
import NButton from '@/components/NButton.vue';
import NStepper from '@/components/NStepper.vue';

const router = useRouter();
const { t, locale } = useI18n();
const cart = useCartStore();
const auth = useAuthStore();

const items = computed(() => cart.lines);
const addr = computed(() => auth.defaultAddress);
</script>

<template>
  <div class="v">
    <NTopBar :title="t('cart.title')" />
    <div class="body">
      <div v-if="items.length === 0" class="empty">
        <div class="e-title">{{ t('cart.empty') }}</div>
        <p class="e-sub">{{ t('cart.emptySub') }}</p>
        <NButton @click="router.push('/home')">{{ t('cart.browse') }}</NButton>
      </div>

      <template v-else>
        <section class="addr">
          <div class="a-label">{{ t('cart.deliveryAddress') }}</div>
          <div class="a-row">
            <div class="a-name">{{ addr?.label }}</div>
            <button class="edit">
              <NIcon name="edit" :size="14" color="ink" /> {{ t('cart.edit') }}
            </button>
          </div>
          <div class="a-full">{{ addr?.address }}</div>
          <div class="a-tags">
            <span class="tag">{{ t('cart.tagHome') }}</span>
            <span class="tag">{{ t('cart.tagNote') }}</span>
          </div>
        </section>

        <section class="items">
          <div v-for="ln in items" :key="ln.item.id" class="item">
            <div class="thumb" :style="{ backgroundImage: `url(${ln.product.img})` }" />
            <div class="info">
              <div class="i-name">{{ locale === 'uk' ? ln.product.nameUk : ln.product.name }}</div>
              <div class="i-sub">{{ ln.product.shortDesc }} · {{ t('common.size') }} {{ ln.item.size }}</div>
            </div>
            <NStepper
              :model-value="ln.item.qty"
              :min="1"
              @update:model-value="(n) => cart.setQty(ln.item.id, n)"
            />
          </div>
        </section>

        <section class="promo-row">
          <NIcon name="tag" :size="18" color="brand" />
          <input :placeholder="t('cart.promoPlaceholder')" />
          <button class="apply">{{ t('cart.apply') }}</button>
        </section>

        <section class="summary">
          <div class="sum">
            <span>{{ t('cart.subtotal') }}</span><span>$ {{ cart.subtotal.toFixed(2) }}</span>
          </div>
          <div class="sum">
            <span>{{ t('cart.delivery') }}</span><span>$ {{ cart.deliveryFee.toFixed(2) }}</span>
          </div>
          <div class="sum total">
            <span>{{ t('cart.total') }}</span><span>$ {{ cart.total.toFixed(2) }}</span>
          </div>
        </section>
      </template>
    </div>

    <div v-if="items.length > 0" class="bottom">
      <div class="pay">
        <div class="p-chip"><NIcon name="wallet" :size="18" color="brand" /></div>
        <div>
          <div class="p-label">{{ t('cart.paymentMethod') }}</div>
          <div class="p-val">Cash/Wallet <NIcon name="arrow-down" :size="12" color="muted" /></div>
        </div>
      </div>
      <NButton full @click="router.push('/checkout')">{{ t('cart.orderNow') }}</NButton>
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
  padding: 0 24px;
}
.empty {
  text-align: center;
  padding: 72px 16px;
}
.e-title {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 18px;
  color: var(--color-ink-1);
}
.e-sub {
  color: var(--color-ink-muted);
  margin: 8px 0 20px;
}
.addr {
  padding: 12px 0 24px;
  border-bottom: 1px solid var(--color-divider-2);
}
.a-label {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 16px;
  color: var(--color-ink-1);
  margin-bottom: 12px;
}
.a-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.a-name {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-1);
}
.edit {
  border: 1px solid var(--color-ink-muted);
  background: transparent;
  color: var(--color-ink-1);
  padding: 6px 10px;
  border-radius: var(--r-lg);
  font-family: var(--font-ui);
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.a-full {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
  margin: 6px 0 10px;
}
.a-tags {
  display: flex;
  gap: 8px;
}
.tag {
  border: 1px solid var(--color-ink-muted);
  color: var(--color-ink-1);
  padding: 3px 8px;
  border-radius: var(--r-lg);
  font-family: var(--font-ui);
  font-size: 10px;
}
.items {
  padding: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-bottom: 1px solid var(--color-divider-2);
}
.item {
  display: grid;
  grid-template-columns: 54px 1fr auto;
  gap: 12px;
  align-items: center;
}
.thumb {
  width: 54px;
  height: 54px;
  border-radius: var(--r-md);
  background-size: cover;
  background-position: center;
}
.i-name {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-1);
}
.i-sub {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.promo-row {
  padding: 16px 0;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 10px;
  align-items: center;
  border-bottom: 1px solid var(--color-divider-2);
}
.promo-row input {
  border: none;
  background: transparent;
  font-family: var(--font-ui);
  font-size: 14px;
  outline: none;
  color: var(--color-ink-1);
}
.apply {
  border: none;
  background: var(--color-accent);
  color: var(--color-accent-ink);
  padding: 8px 14px;
  border-radius: var(--r-sm);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 12px;
}
.summary {
  padding: 16px 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sum {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink-muted);
}
.sum.total {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-ink-1);
  padding-top: 8px;
  border-top: 1px dashed var(--color-divider-2);
}
.bottom {
  padding: 16px 24px calc(24px + var(--safe-bottom));
  border-top-left-radius: var(--r-xl);
  border-top-right-radius: var(--r-xl);
  background: var(--color-bg-surface);
  box-shadow: var(--shadow-sheet);
}
.pay {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.p-chip {
  width: 44px;
  height: 44px;
  border-radius: var(--r-md);
  background: var(--nam-05-paper);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
html[data-theme='dark'] .p-chip {
  background: rgba(198, 124, 78, 0.15);
}
.p-label {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.p-val {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  color: var(--color-ink-1);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
