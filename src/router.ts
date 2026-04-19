import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/home' },
  { path: '/onboarding', component: () => import('@/views/OnboardingView.vue'), meta: { layout: 'full' } },
  { path: '/auth', component: () => import('@/views/AuthView.vue'), meta: { layout: 'full' } },
  { path: '/home', component: () => import('@/views/HomeView.vue'), meta: { nav: true } },
  { path: '/search', component: () => import('@/views/SearchView.vue') },
  { path: '/category/:id', component: () => import('@/views/CategoryView.vue'), props: true },
  { path: '/product/:id', component: () => import('@/views/ProductView.vue'), props: true },
  { path: '/favorites', component: () => import('@/views/FavoritesView.vue'), meta: { nav: true } },
  { path: '/cart', component: () => import('@/views/CartView.vue'), meta: { nav: true } },
  { path: '/checkout', component: () => import('@/views/CheckoutView.vue') },
  { path: '/order/:id', component: () => import('@/views/OrderView.vue'), props: true },
  { path: '/delivery/:id', component: () => import('@/views/DeliveryView.vue'), props: true },
  { path: '/orders', component: () => import('@/views/OrdersHistoryView.vue') },
  { path: '/profile', component: () => import('@/views/ProfileView.vue'), meta: { nav: true } },
  { path: '/addresses', component: () => import('@/views/AddressesView.vue') },
  { path: '/admin', component: () => import('@/views/AdminView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/home' }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
});
