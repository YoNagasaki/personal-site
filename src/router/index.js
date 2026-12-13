import { createRouter, createWebHistory } from 'vue-router'
import profile from '../data/profile.json'

const routes = [
  {
    path: '/',
    name: 'portal',
    component: () => import('../views/PortalView.vue'),
    meta: { title: '欢迎' }
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: '关于我' }
  },
  {
    path: '/anime',
    name: 'anime',
    component: () => import('../views/AnimeView.vue'),
    meta: { title: '追番' }
  },
  {
    path: '/games',
    name: 'games',
    component: () => import('../views/GamesView.vue'),
    meta: { title: '游戏' }
  },
  {
    path: '/arcade',
    name: 'arcade',
    component: () => import('../views/ArcadeView.vue'),
    meta: { title: '游乐场' }
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('../views/ToolsView.vue'),
    meta: { title: '工具箱' }
  },
  {
    path: '/tools/:id',
    name: 'tool',
    component: () => import('../views/ToolDetailView.vue'),
    meta: { title: '工具箱' }
  },
  {
    path: '/stack',
    name: 'stack',
    component: () => import('../views/StackView.vue'),
    meta: { title: '技术栈' }
  },
  {
    path: '/about-site',
    name: 'about-site',
    component: () => import('../views/AboutSiteView.vue'),
    meta: { title: '关于本站' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: '页面不存在' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

const siteTitle = `${profile.name}的个人网站`

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ${profile.name}` : siteTitle
})

export default router