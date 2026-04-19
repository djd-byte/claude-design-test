<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useAuthStore } from '@/stores/auth';
import NTopBar from '@/components/NTopBar.vue';
import NIcon from '@/components/NIcon.vue';

const { t } = useI18n();
const auth = useAuthStore();
</script>

<template>
  <div class="v">
    <NTopBar :title="t('addresses.title')" />
    <div class="body">
      <div v-if="auth.addresses.length === 0" class="empty">
        <div class="ti">{{ t('addresses.empty') }}</div>
        <p>{{ t('addresses.emptySub') }}</p>
      </div>
      <div v-else class="list">
        <article v-for="a in auth.addresses" :key="a.id" class="card">
          <div class="row1">
            <NIcon name="location" :size="18" color="brand" />
            <div class="info">
              <div class="label">{{ a.label }}</div>
              <div class="addr">{{ a.address }}</div>
              <div v-if="a.note" class="note">{{ a.note }}</div>
            </div>
            <span v-if="a.isDefault" class="badge">{{ t('addresses.default') }}</span>
          </div>
          <div class="actions">
            <button v-if="!a.isDefault" class="btn-link" @click="auth.setDefaultAddress(a.id)">
              {{ t('addresses.setDefault') }}
            </button>
            <button v-if="!a.isDefault" class="btn-remove" @click="auth.removeAddress(a.id)">
              {{ t('addresses.remove') }}
            </button>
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
}
.row1 { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: flex-start; }
.info { display: flex; flex-direction: column; gap: 2px; }
.label { font-family: var(--font-ui); font-weight: 700; font-size: 14px; color: var(--color-ink-1); }
.addr { font-family: var(--font-ui); font-size: 13px; color: var(--color-ink-muted); }
.note { font-family: var(--font-ui); font-size: 12px; color: var(--color-ink-muted); font-style: italic; }
.badge {
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--nam-05-paper);
  color: var(--color-accent);
}
.actions { display: flex; gap: 12px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--color-divider-2); }
.btn-link {
  border: none;
  background: transparent;
  color: var(--color-accent);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 13px;
  padding: 0;
  cursor: pointer;
}
.btn-remove {
  border: none;
  background: transparent;
  color: var(--color-promo);
  font-family: var(--font-ui);
  font-weight: 600;
  font-size: 13px;
  padding: 0;
  cursor: pointer;
}
</style>
