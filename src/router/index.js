import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import AdminView from '@/views/AdminView.vue';
import LoginView from '@/views/LoginView.vue';
import RegisterView from '@/views/RegisterView.vue';
import { useUserStore } from '@/stores/user';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminView,
      meta: { requiresAuth: true }
    },
    {
    path: '/register',
    name: 'register',
    component: RegisterView,
    },
    { 
    path: '/:pathMatch(.*)*', 
    redirect: '/login' 
    }
  ],
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  // Redirigir si no está logueado
  if (!userStore.user && to.name !== 'login' && to.name !== 'register') {
    next({ name: 'login' })
    return
  }

  // Solo admin puede entrar al panel
  if (to.name === 'admin' && !userStore.user?.isAdmin) {
    next({ name: 'home' })
    return
  }

  // Evitar que usuarios logueados vuelvan a login/register
  if (userStore.user && (to.name === 'login' || to.name === 'register')) {
    next({ name: userStore.user.isAdmin ? 'admin' : 'home' })
    return
  }

  next()
})

export default router
