import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Order, OrderStatus } from '@/types';

function makeId() {
  return 'o_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export const useOrdersStore = defineStore(
  'orders',
  () => {
    const orders = ref<Order[]>([]);
    const activeId = ref<string | null>(null);

    const active = computed(() => orders.value.find((o) => o.id === activeId.value) ?? null);
    const activeOrders = computed(() =>
      orders.value.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled')
    );
    const pastOrders = computed(() =>
      orders.value.filter((o) => o.status === 'delivered' || o.status === 'cancelled')
    );

    function getById(id: string) {
      return orders.value.find((o) => o.id === id) ?? null;
    }

    function placeOrder(o: Omit<Order, 'id' | 'createdAt' | 'status'>) {
      const order: Order = {
        ...o,
        id: makeId(),
        createdAt: Date.now(),
        status: 'preparing'
      };
      orders.value.unshift(order);
      activeId.value = order.id;
      return order;
    }

    function updateStatus(id: string, status: OrderStatus) {
      const o = orders.value.find((x) => x.id === id);
      if (o) o.status = status;
    }

    function cancel(id: string) {
      updateStatus(id, 'cancelled');
    }

    return { orders, activeId, active, activeOrders, pastOrders, getById, placeOrder, updateStatus, cancel };
  },
  { persist: { key: 'nam.orders' } }
);
