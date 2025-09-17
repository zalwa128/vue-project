import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/pages/Login.vue'
import LoginForm from '@/pages/LoginForm.vue'
import Register from '@/pages/Register.vue'
import Dashboard from '@/pages/Dashboard.vue'
import CartPage from '@/pages/Cart.vue'
import Profile from '@/pages/Profile.vue'
import Orders from '@/pages/Orders.vue'
import Favorites from '@/pages/Favorites.vue'
import CategoryPage from '@/pages/Category.vue'
import RestoDetail from '@/pages/RestoDetail.vue'
import Reviews from '@/pages/Reviews.vue' 
import { useStore } from '@/stores/useStore'

const routes = [
  { path: '/', component: Login },
  { path: '/login', component: LoginForm },
  { path: '/register', component: Register },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/cart', component: CartPage, meta: { requiresAuth: true } },
  { path: '/orders', component: Orders, meta: { requiresAuth: true } },
  { path: '/favorites', component: Favorites, meta: { requiresAuth: true } },
  { path: '/profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/kategori/:category', component: CategoryPage, meta: { requiresAuth: true } },
  { path: '/restaurant/:id', component: RestoDetail, meta: { requiresAuth: true } },
  { path: '/reviews', component: Reviews, meta: { requiresAuth: true } }, 
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const store = useStore()
  if (to.meta.requiresAuth && !store.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router
