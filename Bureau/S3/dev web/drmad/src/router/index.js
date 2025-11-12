import { createRouter, createWebHistory } from 'vue-router'
import ShopView from "@/views/ShopView.vue";

const routes = [
  {
    path: '/shop',
    component: ShopView,
    children: [
      {
        path: 'home',
        alias: '',
        name: 'shophome',
        components: {
          shopmain: () => import('@/views/ShopHome.vue')
        }
      },
      {
        path: 'login',
        name: 'shoplogin',
        components: {
          shopmain: () => import('@/views/ShopLoginView.vue')
        }
      },
      {
        path: 'buy',
        name: 'shopbuy',
        components: {
          shopmain: () => import('@/views/ShopBuy.vue')
        }
      },
      {
        path: 'pay/:orderId?',
        name: 'shoppay',
        props: true,
        components: {
          shopmain: () => import('@/views/ShopPay.vue')
        }
      },
      {
        path: 'orders',
        name: 'shoporders',
        components: {
          shopmain: () => import('@/views/ShopOrders.vue')
        }
      }
    ]
  },
  {
    path: '/shop/items',
    name: 'shopitems',
    component: () => import('@/views/VirusesView.vue')
  },
  {
    path: '/bank/account',
    name: 'bankaccount',
    component: () => import('@/views/BankAccountView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
