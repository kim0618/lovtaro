import { createRouter, createWebHistory } from 'vue-router'
import { PREMIUM_ON } from '../data/kmong.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/HomePage.vue'),
  },
  {
    path: '/today',
    name: 'today',
    component: () => import('../pages/TodayPage.vue'),
  },
  {
    path: '/reading/mind',
    name: 'reading-mind',
    component: () => import('../pages/ReadingMindPage.vue'),
  },
  {
    path: '/reading/reunion',
    name: 'reading-reunion',
    component: () => import('../pages/ReadingReunionPage.vue'),
  },
  {
    path: '/reading/contact',
    name: 'reading-contact',
    component: () => import('../pages/ReadingContactPage.vue'),
  },
  {
    path: '/reading/yesno',
    name: 'reading-yesno',
    component: () => import('../pages/ReadingYesNoPage.vue'),
  },
  {
    path: '/reading/compatibility',
    name: 'reading-compatibility',
    component: () => import('../pages/ReadingCompatibilityPage.vue'),
  },
  {
    path: '/reading/3cards',
    name: 'reading-3cards',
    component: () => import('../pages/ThreeCardsPage.vue'),
  },
  {
    path: '/reading/love',
    name: 'reading-love',
    component: () => import('../pages/ReadingLovePage.vue'),
  },
  {
    path: '/reading/newyear',
    name: 'reading-newyear',
    component: () => import('../pages/ReadingNewYearPage.vue'),
  },
  {
    path: '/test',
    name: 'test-hub',
    component: () => import('../pages/TestHubPage.vue'),
  },
  {
    path: '/test/:slug',
    name: 'test',
    component: () => import('../pages/TestPage.vue'),
  },
  {
    path: '/history',
    name: 'history',
    component: () => import('../pages/HistoryPage.vue'),
  },
  {
    path: '/cards',
    name: 'cards',
    component: () => import('../pages/CardsPage.vue'),
  },
  {
    path: '/cards/:id',
    name: 'card-detail',
    component: () => import('../pages/CardDetailPage.vue'),
  },
  {
    path: '/link',
    name: 'link',
    component: () => import('../pages/LinkPage.vue'),
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('../pages/PrivacyPage.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../pages/AboutPage.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../pages/ContactPage.vue'),
  },
  {
    path: '/editorial-policy',
    name: 'editorial-policy',
    component: () => import('../pages/EditorialPolicyPage.vue'),
  },
  {
    path: '/disclaimer',
    name: 'disclaimer',
    component: () => import('../pages/DisclaimerPage.vue'),
  },
  {
    path: '/guide',
    name: 'guide',
    component: () => import('../pages/GuideIndexPage.vue'),
  },
  {
    path: '/guide/:slug',
    name: 'guide-detail',
    component: () => import('../pages/GuideDetailPage.vue'),
  },
  {
    path: '/dream',
    name: 'dream',
    component: () => import('../pages/DreamIndexPage.vue'),
  },
  {
    path: '/dream/:slug',
    name: 'dream-detail',
    component: () => import('../pages/DreamDetailPage.vue'),
  },
  // 프리미엄 스위치(data/kmong.js PREMIUM_ON)가 꺼져 있으면 홈으로 보낸다(2026-12-02)
  PREMIUM_ON
    ? { path: '/premium', name: 'premium', component: () => import('../pages/PremiumPage.vue') }
    : { path: '/premium', redirect: '/' },
  {
    // 운영자 전용 카드 뽑기 도구 (검색 비노출·sitemap 제외·미링크)
    path: '/rt-draw-k39f2',
    name: 'draw-tool',
    component: () => import('../pages/DrawToolPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../pages/NotFoundPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
