import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<string[]>([]);
    const has = (id: string) => ids.value.includes(id);
    const count = computed(() => ids.value.length);

    function toggle(id: string) {
      if (has(id)) ids.value = ids.value.filter((x) => x !== id);
      else ids.value.push(id);
    }

    return { ids, has, count, toggle };
  },
  { persist: { key: 'nam.favorites' } }
);
