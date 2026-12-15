import { createRouter, createWebHistory } from 'vue-router'
import { useSeo } from '@/composables/useSeo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('@/pages/Home.vue') },
    { path: '/projects', name: 'projects', component: () => import('@/pages/Projects.vue') },
    {
      path: '/projects/:slug',
      name: 'project',
      component: () => import('@/pages/ProjectDetail.vue'),
      props: true,
    },
    { path: '/cv', name: 'cv', component: () => import('@/pages/Cv.vue') },
    // Old routes from the previous version of the site.
    { path: '/about', redirect: { path: '/', hash: '#about' } },
    { path: '/skills', redirect: { path: '/', hash: '#skills' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFound.vue') },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => useSeo().update(to))

export default router
