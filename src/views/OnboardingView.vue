<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useUiStore } from '@/stores/ui';
import NButton from '@/components/NButton.vue';

const router = useRouter();
const ui = useUiStore();
const { t } = useI18n();

function start() {
  ui.completeOnboarding();
  router.replace('/home');
}
</script>

<template>
  <div class="onb">
    <div class="hero" />
    <div class="scrim">
      <h1 class="heading" v-html="t('onboarding.heading').replace(/\n/g, '<br/>')" />
      <p class="sub" v-html="t('onboarding.sub').replace(/\n/g, '<br/>')" />
      <NButton full @click="start">{{ t('onboarding.cta') }}</NButton>
    </div>
  </div>
</template>

<style scoped>
.onb {
  position: fixed;
  inset: 0;
  background: #000;
}
.hero {
  position: absolute;
  inset: 0;
  background: url('/images/onboarding-hero.png') center/cover;
}
.scrim {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 24px calc(54px + var(--safe-bottom));
  background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.85) 100%);
  text-align: center;
  max-width: var(--stage-max-w);
  margin: 0 auto;
}
.heading {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 34px;
  line-height: 1.2;
  color: #fff;
  margin: 0;
  letter-spacing: 0.005em;
}
.sub {
  font-family: var(--font-ui);
  font-weight: 400;
  font-size: 14px;
  line-height: 1.5;
  color: #a2a2a2;
  margin: 8px 0 28px;
}
@media (min-width: 900px) {
  .onb {
    position: absolute;
    inset: 0;
    border-radius: 36px;
    overflow: hidden;
  }
}
</style>
