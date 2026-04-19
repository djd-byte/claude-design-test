import { createApp } from 'vue';
import { createPinia } from 'pinia';
import piniaPersist from 'pinia-plugin-persistedstate';
import App from './App.vue';
import { router } from './router';
import { i18n } from './i18n';
import './styles/tokens.css';
import './styles/base.css';

const app = createApp(App);
const pinia = createPinia();
pinia.use(piniaPersist);

app.use(pinia);
app.use(router);
app.use(i18n);

// Router guard: first-run onboarding
import { useUiStore } from './stores/ui';
router.beforeEach((to) => {
  const ui = useUiStore();
  if (ui.showOnboarding && to.path !== '/onboarding' && to.path !== '/auth') {
    return '/onboarding';
  }
});

app.mount('#app');
