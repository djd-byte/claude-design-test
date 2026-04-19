<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useOrdersStore } from '@/stores/orders';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';
import NButton from '@/components/NButton.vue';

const props = defineProps<{ id: string }>();
const router = useRouter();
const { t } = useI18n();
const orders = useOrdersStore();

const order = computed(() => orders.getById(props.id));
const steps = ['preparing', 'prepared', 'onTheWay', 'delivered'] as const;

// progress index auto-advances every ~6s for demo
const stepIdx = ref(0);
let tmr: number | null = null;
onMounted(() => {
  tmr = window.setInterval(() => {
    if (stepIdx.value < steps.length - 1) stepIdx.value++;
  }, 6000);
});
onUnmounted(() => {
  if (tmr !== null) clearInterval(tmr);
});
</script>

<template>
  <div class="v" v-if="order">
    <div class="map">
      <img src="/images/delivery-map.png" alt="map" />
      <div class="back" @click="router.back()">
        <NIcon name="arrow-left" :size="18" color="ink" />
      </div>
    </div>

    <div class="sheet">
      <div class="grip" />
      <div class="eta">
        <div class="label">{{ t('delivery.arriving') }}</div>
        <h1>10 min</h1>
      </div>
      <div class="bar">
        <div
          v-for="(s, i) in steps"
          :key="s"
          :class="['step', { done: i <= stepIdx, active: i === stepIdx }]"
        >
          <span class="dot" />
          <span class="txt">{{ t(`delivery.steps.${s}`) }}</span>
        </div>
      </div>

      <div class="hr" />

      <div class="driver">
        <div class="avatar" />
        <div class="info">
          <div class="dname">{{ t('delivery.driverName') }}</div>
          <div class="dsub">
            <NIcon name="star" :size="14" color="star" />
            4.9 · {{ t('delivery.deliveredOrders') }}
          </div>
        </div>
        <button class="icon-btn"><NIcon name="message" :size="18" color="ink" /></button>
        <button class="icon-btn"><NIcon name="phone" :size="18" color="ink" /></button>
      </div>

      <NButton variant="dark" full @click="router.push('/home')">{{ t('delivery.backHome') }}</NButton>
    </div>
  </div>
</template>

<style scoped>
.v {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-app);
  overflow: hidden;
  position: relative;
}
.map {
  position: absolute;
  inset: 0;
  background: #e7ecef;
}
.map img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.back {
  position: absolute;
  top: calc(16px + var(--safe-top));
  left: 16px;
  width: 40px;
  height: 40px;
  background: var(--color-bg-surface);
  border-radius: 50%;
  box-shadow: var(--shadow-chip);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sheet {
  margin-top: auto;
  background: var(--color-bg-surface);
  border-top-left-radius: 28px;
  border-top-right-radius: 28px;
  padding: 8px 24px calc(20px + var(--safe-bottom));
  position: relative;
  z-index: 1;
  box-shadow: var(--shadow-sheet);
}
.grip {
  width: 40px;
  height: 4px;
  border-radius: 999px;
  background: var(--color-divider-2);
  margin: 0 auto 14px;
}
.eta .label {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.eta h1 {
  font-family: var(--font-ui);
  font-size: 32px;
  font-weight: 700;
  color: var(--color-ink-1);
  margin: 4px 0 16px;
}
.bar {
  display: flex;
  justify-content: space-between;
  position: relative;
}
.bar::before {
  content: '';
  position: absolute;
  top: 7px;
  left: 8px;
  right: 8px;
  height: 2px;
  background: var(--color-divider-2);
  z-index: 0;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
  flex: 1;
  text-align: center;
}
.dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-bg-surface);
  border: 2px solid var(--color-divider-2);
}
.step.done .dot { background: var(--color-accent); border-color: var(--color-accent); }
.step.active .dot { box-shadow: 0 0 0 4px rgba(198, 124, 78, 0.2); }
.txt {
  font-family: var(--font-ui);
  font-size: 11px;
  color: var(--color-ink-muted);
  max-width: 70px;
}
.step.done .txt { color: var(--color-ink-1); font-weight: 600; }
.hr { height: 1px; background: var(--color-divider-2); margin: 20px 0; }
.driver {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: url('/images/driver-profile.png') center/cover;
}
.dname {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 15px;
  color: var(--color-ink-1);
}
.dsub {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.icon-btn {
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-divider-2);
  border-radius: 50%;
  background: var(--color-bg-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
