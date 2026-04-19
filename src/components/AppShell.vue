<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import NTabBar from './NTabBar.vue';

const route = useRoute();
const showNav = computed(() => !!route.meta.nav);
</script>

<template>
  <div class="shell">
    <div class="stage">
      <main class="content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
      <NTabBar v-if="showNav" />
    </div>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  background: var(--color-bg-app);
}
.stage {
  width: 100%;
  max-width: var(--stage-max-w);
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-app);
  position: relative;
  overflow: hidden;
}
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  position: relative;
}

/* On wide desktops show a mock phone frame */
@media (min-width: 900px) {
  .shell {
    padding: 32px;
    align-items: center;
  }
  .stage {
    max-width: 430px;
    min-height: unset;
    height: min(900px, calc(100vh - 64px));
    border-radius: 36px;
    box-shadow:
      0 30px 60px rgba(31, 32, 40, 0.24),
      0 0 0 10px #1a1a1a;
  }
}
</style>
