<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/auth';
import NButton from '@/components/NButton.vue';

const router = useRouter();
const auth = useAuthStore();
const { t } = useI18n();

const email = ref('');
const password = ref('');

function signIn() {
  auth.signIn(email.value || 'friend@namcoffee.app');
  router.replace('/home');
}
function guest() {
  auth.signInAsGuest();
  router.replace('/home');
}
</script>

<template>
  <div class="auth">
    <div class="top">
      <div class="logo">
        <div class="bead" />
        <span>Nam Coffee</span>
      </div>
      <h1>{{ t('auth.signIn') }}</h1>
    </div>
    <form class="form" @submit.prevent="signIn">
      <label>
        <span>{{ t('auth.email') }}</span>
        <input v-model="email" type="email" placeholder="you@namcoffee.app" />
      </label>
      <label>
        <span>{{ t('auth.password') }}</span>
        <input v-model="password" type="password" placeholder="••••••••" />
      </label>
      <NButton full type="submit">{{ t('auth.signIn') }}</NButton>
    </form>
    <div class="divider"><span>{{ t('auth.orContinue') }}</span></div>
    <button class="guest" @click="guest">{{ t('auth.guest') }}</button>
  </div>
</template>

<style scoped>
.auth {
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg-app);
  padding: calc(48px + var(--safe-top)) 24px 32px;
  max-width: var(--stage-max-w);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}
.top {
  margin-bottom: 32px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 20px;
  color: var(--color-ink-1);
}
.bead {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-accent);
}
h1 {
  font-family: var(--font-ui);
  font-size: 32px;
  font-weight: 700;
  margin: 24px 0 0;
  color: var(--color-ink-1);
  line-height: 1.2;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}
.form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.form span {
  font-family: var(--font-ui);
  font-size: 12px;
  color: var(--color-ink-muted);
}
.form input {
  padding: 14px 16px;
  border: 1px solid var(--color-border-input);
  border-radius: var(--r-md);
  background: var(--color-bg-surface);
  font-family: var(--font-ui);
  font-size: 14px;
  color: var(--color-ink-1);
  outline: none;
}
.form input:focus {
  border-color: var(--color-accent);
}
.divider {
  text-align: center;
  color: var(--color-ink-muted);
  font-size: 12px;
  margin: 16px 0;
  position: relative;
}
.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: var(--color-divider-2);
}
.divider::before { left: 0; }
.divider::after { right: 0; }
.guest {
  border: 1px solid var(--color-border-input);
  background: transparent;
  color: var(--color-ink-1);
  padding: 14px;
  border-radius: var(--r-md);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
}
</style>
