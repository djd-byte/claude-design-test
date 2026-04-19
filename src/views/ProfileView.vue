<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/auth';
import { useUiStore } from '@/stores/ui';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';

const router = useRouter();
const { t, locale } = useI18n();
const auth = useAuthStore();
const ui = useUiStore();

const rows = [
  { id: 'orders', icon: 'receipt', path: '/orders' },
  { id: 'favorites', icon: 'heart', path: '/favorites' },
  { id: 'addresses', icon: 'location', path: '/profile' },
  { id: 'admin', icon: 'settings', path: '/admin' }
] as const;

function toggleLang() {
  locale.value = locale.value === 'uk' ? 'en' : 'uk';
  ui.setLocale(locale.value as 'uk' | 'en');
}
function toggleTheme() {
  ui.setTheme(ui.theme === 'dark' ? 'light' : 'dark');
}
function signOut() {
  auth.signOut();
  router.replace('/auth');
}
</script>

<template>
  <div class="v">
    <NTopBar :title="t('profile.title')" hideBack />
    <div class="body">
      <div class="head">
        <div class="av" :style="{ backgroundImage: `url(${auth.user?.avatar ?? '/images/driver-profile.png'})` }" />
        <div>
          <div class="n">{{ auth.user?.name ?? t('profile.guest') }}</div>
          <div class="e">{{ auth.user?.email ?? '—' }}</div>
        </div>
      </div>

      <section class="list">
        <button v-for="r in rows" :key="r.id" class="item" @click="router.push(r.path)">
          <NIcon :name="r.icon" :size="20" color="brand" />
          <span>{{ t(`profile.rows.${r.id}`) }}</span>
          <NIcon name="arrow-right" :size="16" color="muted" />
        </button>
      </section>

      <section class="list">
        <button class="item" @click="toggleLang">
          <NIcon name="globe" :size="20" color="brand" />
          <span>{{ t('profile.language') }}</span>
          <span class="val">{{ locale === 'uk' ? 'Українська' : 'English' }}</span>
        </button>
        <button class="item" @click="toggleTheme">
          <NIcon name="moon" :size="20" color="brand" />
          <span>{{ t('profile.theme') }}</span>
          <span class="val">{{ ui.theme === 'dark' ? t('profile.dark') : t('profile.light') }}</span>
        </button>
      </section>

      <button class="signout" @click="signOut">{{ t('profile.signOut') }}</button>
    </div>
  </div>
</template>

<style scoped>
.v { flex: 1; display: flex; flex-direction: column; padding-top: var(--safe-top); overflow: hidden; }
.body { flex: 1; overflow-y: auto; padding: 0 24px 24px; }
.head {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 14px;
  padding: 16px 0 24px;
}
.av { width: 64px; height: 64px; border-radius: 50%; background-size: cover; background-position: center; }
.n { font-family: var(--font-ui); font-weight: 700; font-size: 18px; color: var(--color-ink-1); }
.e { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-muted); margin-top: 2px; }
.list {
  background: var(--color-bg-surface);
  border: 1px solid var(--color-divider-2);
  border-radius: var(--r-md);
  margin-bottom: 16px;
  overflow: hidden;
}
.item {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border: none;
  background: transparent;
  font-family: var(--font-ui);
  font-weight: 500;
  font-size: 14px;
  color: var(--color-ink-1);
  text-align: left;
  border-bottom: 1px solid var(--color-divider-2);
}
.item:last-child { border-bottom: none; }
.val { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-muted); }
.signout {
  width: 100%;
  padding: 14px;
  background: transparent;
  border: 1px solid var(--color-promo);
  color: var(--color-promo);
  border-radius: var(--r-md);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 14px;
  margin-top: 8px;
}
</style>
