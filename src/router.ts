import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './views/HomePage.vue';
import LegacyPage from './views/LegacyPage.vue';

const legacyPaths = [
  '/chat.html',
  '/explanations.html',
  '/games/pong/index.html',
  '/games/breakout/index.html',
  '/games/minesweeper/index.html',
  '/games/snake/index.html',
  '/games/spaceinvaders/index.html'
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/index.html', component: HomePage },
    ...legacyPaths.map((path) => ({
      path,
      component: LegacyPage,
      props: { pagePath: path }
    })),
    { path: '/:pathMatch(.*)*', redirect: '/index.html' }
  ],
  scrollBehavior: () => ({ top: 0 })
});
