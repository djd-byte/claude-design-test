import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CartItem, Size } from '@/types';
import { products, sizeMultiplier } from '@/data/products';

function makeId() {
  return 'c_' + Math.random().toString(36).slice(2, 10);
}

export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref<CartItem[]>([]);

    const count = computed(() => items.value.reduce((n, i) => n + i.qty, 0));
    const distinctCount = computed(() => items.value.length);

    const lines = computed(() =>
      items.value
        .map((i) => {
          const p = products.find((pr) => pr.id === i.productId);
          if (!p) return null;
          const unitPrice = +(p.price * sizeMultiplier[i.size]).toFixed(2);
          return {
            item: i,
            product: p,
            unitPrice,
            total: +(unitPrice * i.qty).toFixed(2)
          };
        })
        .filter(Boolean) as Array<{
        item: CartItem;
        product: (typeof products)[number];
        unitPrice: number;
        total: number;
      }>
    );

    const subtotal = computed(() => +lines.value.reduce((s, l) => s + l.total, 0).toFixed(2));
    const deliveryFee = computed(() => (lines.value.length > 0 ? 2.00 : 0));
    const total = computed(() => +(subtotal.value + deliveryFee.value).toFixed(2));

    function add(productId: string, size: Size = 'M', qty = 1) {
      const existing = items.value.find((i) => i.productId === productId && i.size === size);
      if (existing) existing.qty += qty;
      else items.value.push({ id: makeId(), productId, size, qty, addedAt: Date.now() });
    }
    function setQty(id: string, qty: number) {
      const it = items.value.find((i) => i.id === id);
      if (!it) return;
      if (qty <= 0) remove(id);
      else it.qty = qty;
    }
    function remove(id: string) {
      items.value = items.value.filter((i) => i.id !== id);
    }
    function clear() {
      items.value = [];
    }

    return { items, count, distinctCount, lines, subtotal, deliveryFee, total, add, setQty, remove, clear };
  },
  { persist: { key: 'nam.cart' } }
);
