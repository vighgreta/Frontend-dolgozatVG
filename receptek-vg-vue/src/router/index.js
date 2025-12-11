import { createRouter, createWebHistory } from 'vue-router'

// Oldalak importálása
import Foods from '../pages/Foods.vue'
import Receipt from '../pages/Receipt.vue'

const routes = [
  { path: '/foods', component: Foods },
  { path: '/receipt', component: Receipt }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

