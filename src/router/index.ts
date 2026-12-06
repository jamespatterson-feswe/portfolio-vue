import { createRouter, createWebHistory } from 'vue-router'
import Main from '@/views/Main.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Main,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/about/About.vue'),
    },
    {
      path: '/experience',
      name: 'experience',
      component: () => import('@/views/experience/Experience.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/projects/Projects.vue'),
    },
  ],
})

export default router
